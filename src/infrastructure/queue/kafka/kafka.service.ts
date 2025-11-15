import { Injectable, Inject, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { Producer, Consumer } from 'kafkajs';
import { KAFKA_PRODUCER, KAFKA_CONSUMER } from './kafka.module';

export interface KafkaMessage {
  topic: string;
  messages: Array<{
    key?: string;
    value: string | object;
    partition?: number;
    headers?: Record<string, string>;
  }>;
}

@Injectable()
export class KafkaService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(KafkaService.name);

  constructor(
    @Inject(KAFKA_PRODUCER)
    private readonly producer: Producer,
    @Inject(KAFKA_CONSUMER)
    private readonly consumer: Consumer,
  ) {}

  async onModuleInit() {
    try {
      await this.producer.connect();
      await this.consumer.connect();
      this.logger.log('Kafka producer and consumer connected');
    } catch (error) {
      this.logger.error('Failed to connect to Kafka', error);
      throw error;
    }
  }

  async onModuleDestroy() {
    try {
      await this.producer.disconnect();
      await this.consumer.disconnect();
      this.logger.log('Kafka producer and consumer disconnected');
    } catch (error) {
      this.logger.error('Error disconnecting from Kafka', error);
    }
  }

  async sendMessage(topic: string, message: object | string, key?: string): Promise<void> {
    try {
      const value = typeof message === 'string' ? message : JSON.stringify(message);
      await this.producer.send({
        topic,
        messages: [
          {
            key,
            value,
          },
        ],
      });
      this.logger.debug(`Message sent to topic: ${topic}`);
    } catch (error) {
      this.logger.error(`Failed to send message to topic: ${topic}`, error);
      throw error;
    }
  }

  async sendBatch(messages: KafkaMessage): Promise<void> {
    try {
      await this.producer.send(messages);
      this.logger.debug(`Batch messages sent to topic: ${messages.topic}`);
    } catch (error) {
      this.logger.error(`Failed to send batch messages to topic: ${messages.topic}`, error);
      throw error;
    }
  }

  async subscribe(topic: string, fromBeginning: boolean = false): Promise<void> {
    try {
      await this.consumer.subscribe({ topic, fromBeginning });
      this.logger.log(`Subscribed to topic: ${topic}`);
    } catch (error) {
      this.logger.error(`Failed to subscribe to topic: ${topic}`, error);
      throw error;
    }
  }

  async run(
    handler: (message: {
      topic: string;
      partition: number;
      message: {
        key?: Buffer;
        value: Buffer;
        headers?: Record<string, Buffer>;
        timestamp: string;
        offset: string;
      };
    }) => Promise<void>,
  ): Promise<void> {
    try {
      await this.consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
          try {
            await handler({
              topic,
              partition,
              message: {
                key: message.key,
                value: message.value,
                headers: message.headers,
                timestamp: message.timestamp,
                offset: message.offset,
              },
            });
          } catch (error) {
            this.logger.error(`Error processing message from topic: ${topic}`, error);
          }
        },
      });
    } catch (error) {
      this.logger.error('Error running consumer', error);
      throw error;
    }
  }
}

