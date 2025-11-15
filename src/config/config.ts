import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  port: parseInt(process.env.PORT || '3000', 10),
  grpcUrl: process.env.GRPC_URL || '0.0.0.0:5000',
  postgres: {
    host: process.env.POSTGRES_HOST || 'localhost',
    port: parseInt(process.env.POSTGRES_PORT || '5432', 10),
    username: process.env.POSTGRES_USER || 'postgres',
    password: process.env.POSTGRES_PASSWORD || 'postgres',
    database: process.env.POSTGRES_DB || 'user_service',
    sync: process.env.POSTGRES_SYNC === 'true',
    logging: process.env.POSTGRES_LOGGING === 'true',
  },
  cassandra: {
    contactPoints: process.env.CASSANDRA_CONTACT_POINTS?.split(',') || ['localhost'],
    dataCenter: process.env.CASSANDRA_DATA_CENTER || 'datacenter1',
    keyspace: process.env.CASSANDRA_KEYSPACE || 'user_service',
    username: process.env.CASSANDRA_USER || 'cassandra',
    password: process.env.CASSANDRA_PASSWORD || 'cassandra',
  },
  kafka: {
    clientId: process.env.KAFKA_CLIENT_ID || 'user-service',
    brokers: process.env.KAFKA_BROKERS?.split(',') || ['localhost:9092'],
    groupId: process.env.KAFKA_GROUP_ID || 'user-service-group',
    retries: parseInt(process.env.KAFKA_RETRIES || '8', 10),
    initialRetryTime: parseInt(process.env.KAFKA_INITIAL_RETRY_TIME || '100', 10),
  },
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
    password: process.env.REDIS_PASSWORD,
    db: parseInt(process.env.REDIS_DB || '0', 10),
  },
}));

