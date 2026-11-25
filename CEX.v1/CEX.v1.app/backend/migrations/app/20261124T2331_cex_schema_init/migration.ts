#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/27f1ba7420ec3c5bf6f561f7b89e6a773ed7e2e061ae8484ab727e67222cb035/contract';
import endContract from '../../snapshots/27f1ba7420ec3c5bf6f561f7b89e6a773ed7e2e061ae8484ab727e67222cb035/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'Balance',
        columns: [
          col('asset', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('available', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('locked', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('userId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Fill',
        columns: [
          col('buyOrderId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('buyerId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('price', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('qty', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('sellOrderId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('sellerId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('symbol', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Order',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('filledQty', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('price', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('qty', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('side', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('OPEN'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('symbol', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('type', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('Order_side_check_bd9cf7b6', sql`"side" IN ('BUY', 'SELL')`),
          checkExpression(
            'Order_status_check_1e573ef9',
            sql`"status" IN ('OPEN', 'PARTIALLY_FILLED', 'FILLED', 'CANCELLED')`,
          ),
          checkExpression('Order_type_check_a1c692a0', sql`"type" IN ('LIMIT', 'MARKET')`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Stock',
        columns: [
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('symbol', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'User',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('password', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('username', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Balance',
        constraint: 'Balance_userId_asset_key',
        columns: ['userId', 'asset'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Stock',
        constraint: 'Stock_symbol_key',
        columns: ['symbol'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_username_key',
        columns: ['username'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Balance',
        index: 'Balance_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Fill',
        index: 'Fill_buyOrderId_idx_b2ba754f',
        columns: ['buyOrderId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Fill',
        index: 'Fill_buyerId_idx_80be0de9',
        columns: ['buyerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Fill',
        index: 'Fill_sellOrderId_idx_324f0b17',
        columns: ['sellOrderId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Fill',
        index: 'Fill_sellerId_idx_d71255f2',
        columns: ['sellerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Fill',
        index: 'Fill_symbol_createdAt_idx_f77e94af',
        columns: ['symbol', 'createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Fill',
        index: 'Fill_symbol_idx_e143cfc5',
        columns: ['symbol'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Order',
        index: 'Order_symbol_idx_e143cfc5',
        columns: ['symbol'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Order',
        index: 'Order_symbol_side_status_price_createdAt_idx_f51a109e',
        columns: ['symbol', 'side', 'status', 'price', 'createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Order',
        index: 'Order_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Order',
        index: 'Order_userId_status_idx_e4a128ba',
        columns: ['userId', 'status'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Balance',
        foreignKey: {
          name: 'Balance_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Fill',
        foreignKey: {
          name: 'Fill_symbol_fkey',
          columns: ['symbol'],
          references: { schema: 'public', table: 'Stock', columns: ['symbol'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Fill',
        foreignKey: {
          name: 'Fill_buyOrderId_fkey',
          columns: ['buyOrderId'],
          references: { schema: 'public', table: 'Order', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Fill',
        foreignKey: {
          name: 'Fill_sellOrderId_fkey',
          columns: ['sellOrderId'],
          references: { schema: 'public', table: 'Order', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Fill',
        foreignKey: {
          name: 'Fill_buyerId_fkey',
          columns: ['buyerId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Fill',
        foreignKey: {
          name: 'Fill_sellerId_fkey',
          columns: ['sellerId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Order',
        foreignKey: {
          name: 'Order_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Order',
        foreignKey: {
          name: 'Order_symbol_fkey',
          columns: ['symbol'],
          references: { schema: 'public', table: 'Stock', columns: ['symbol'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
