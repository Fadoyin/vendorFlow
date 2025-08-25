import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import * as handlebars from 'handlebars';
import * as fs from 'fs';
import * as path from 'path';

export interface EmailOptions {
  to: string | string[];
  subject: string;
  template?: string;
  context?: Record<string, any>;
  html?: string;
  text?: string;
  attachments?: Array<{
    filename: string;
    content: string | Buffer;
    contentType?: string;
  }>;
}

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private transporter: nodemailer.Transporter;
  private readonly templatesDir: string;

  constructor(private readonly configService: ConfigService) {
    this.templatesDir = path.join(__dirname, 'templates');
    this.initializeTransporter();
  }

  private async initializeTransporter() {
    const emailProvider = this.configService.get<string>(
      'EMAIL_PROVIDER',
      'smtp',
    );

    switch (emailProvider) {
      case 'aws-ses':
        this.transporter = nodemailer.createTransport({
          host: `email-smtp.${this.configService.get<string>('AWS_REGION', 'us-east-1')}.amazonaws.com`,
          port: 587,
          secure: false,
          auth: {
            user: this.configService.get<string>('AWS_SES_USERNAME'),
            pass: this.configService.get<string>('AWS_SES_PASSWORD'),
          },
        });
        break;

      case 'smtp':
      default:
        this.transporter = nodemailer.createTransport({
          host: this.configService.get<string>('SMTP_HOST', 'localhost'),
          port: this.configService.get<number>('SMTP_PORT', 587),
          secure: false,
          auth: {
            user: this.configService.get<string>('SMTP_USER'),
            pass: this.configService.get<string>('SMTP_PASS'),
          },
        });
        break;
    }

    // Verify connection
    try {
      await this.transporter.verify();
      this.logger.log('Email service initialized successfully');
    } catch (error) {
      this.logger.error('Email service initialization failed:', error.message);
    }
  }

  async sendEmail(options: EmailOptions): Promise<boolean> {
    try {
      let htmlContent = options.html;
      let textContent = options.text;

      // Use template if provided
      if (options.template) {
        const templateData = await this.loadTemplate(options.template);
        if (templateData) {
          const template = handlebars.compile(templateData);
          htmlContent = template(options.context || {});
          textContent = this.htmlToText(htmlContent);
        }
      }

      const mailOptions = {
        from: this.configService.get<string>(
          'EMAIL_FROM',
          'noreply@vendor-management.com',
        ),
        to: Array.isArray(options.to) ? options.to.join(',') : options.to,
        subject: options.subject,
        html: htmlContent,
        text: textContent,
        attachments: options.attachments,
      };

      const result = await this.transporter.sendMail(mailOptions);
      this.logger.log(
        `Email sent successfully to ${options.to}: ${result.messageId}`,
      );
      return true;
    } catch (error) {
      this.logger.error(
        `Failed to send email to ${options.to}:`,
        error.message,
      );
      return false;
    }
  }

  async sendOrderStatusEmail(
    to: string,
    orderId: string,
    status: string,
    orderDetails: any,
  ): Promise<boolean> {
    return await this.sendEmail({
      to,
      subject: `Order Status Update - ${orderId}`,
      template: 'order-status',
      context: {
        orderId,
        status,
        orderDetails,
        updateDate: new Date().toLocaleDateString(),
      },
    });
  }

  async sendPaymentConfirmationEmail(
    to: string,
    paymentId: string,
    amount: number,
    status: string,
  ): Promise<boolean> {
    return await this.sendEmail({
      to,
      subject: `Payment ${status} - ${paymentId}`,
      template: 'payment-confirmation',
      context: {
        paymentId,
        amount: amount.toFixed(2),
        status,
        date: new Date().toLocaleDateString(),
      },
    });
  }

  async sendForecastReadyEmail(
    to: string,
    forecastId: string,
    forecastType: string,
    forecastDetails: any,
  ): Promise<boolean> {
    return await this.sendEmail({
      to,
      subject: `${forecastType} Forecast Ready`,
      template: 'forecast-ready',
      context: {
        forecastId,
        forecastType,
        forecastDetails,
        generatedDate: new Date().toLocaleDateString(),
      },
    });
  }

  async sendWelcomeEmail(to: string, userName: string): Promise<boolean> {
    return await this.sendEmail({
      to,
      subject: 'Welcome to Vendor Management Platform',
      template: 'welcome',
      context: {
        userName,
        loginUrl: this.configService.get<string>(
          'FRONTEND_URL',
          'http://localhost:3000',
        ),
        supportEmail: this.configService.get<string>(
          'SUPPORT_EMAIL',
          'support@vendor-management.com',
        ),
      },
    });
  }

  async sendPasswordResetEmail(
    to: string,
    resetToken: string,
  ): Promise<boolean> {
    const resetUrl = `${this.configService.get<string>('FRONTEND_URL', 'http://localhost:3000')}/reset-password?token=${resetToken}`;

    return await this.sendEmail({
      to,
      subject: 'Password Reset Request',
      template: 'password-reset',
      context: {
        resetUrl,
        expiryHours: 24,
      },
    });
  }

  private async loadTemplate(templateName: string): Promise<string | null> {
    try {
      const templatePath = path.join(this.templatesDir, `${templateName}.hbs`);
      if (fs.existsSync(templatePath)) {
        return fs.readFileSync(templatePath, 'utf8');
      }
      return null;
    } catch (error) {
      this.logger.error(
        `Failed to load template ${templateName}:`,
        error.message,
      );
      return null;
    }
  }

  private htmlToText(html: string): string {
    // Simple HTML to text conversion
    return html
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .trim();
  }

  async sendBulkEmail(
    emails: EmailOptions[],
  ): Promise<{ success: number; failed: number }> {
    let success = 0;
    let failed = 0;

    for (const email of emails) {
      const result = await this.sendEmail(email);
      if (result) {
        success++;
      } else {
        failed++;
      }
    }

    this.logger.log(`Bulk email sent: ${success} success, ${failed} failed`);
    return { success, failed };
  }

  async testConnection(): Promise<boolean> {
    try {
      await this.transporter.verify();
      return true;
    } catch (error) {
      this.logger.error('Email connection test failed:', error.message);
      return false;
    }
  }
}
