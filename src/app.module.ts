import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { BooksModule } from './books/books.module.js';
import { AuthModule } from './auth/auth.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthorsModule } from './authors/authors.module.js';
import { CustomersModule } from './customers/customers.module.js';
import { CategoriesModule } from './categories/categories.module.js';
import { CustomerAddressesModule } from './customer_addresses/customer_addresses.module.js';
import { PublishersModule } from './publishers/publishers.module.js';
import { OrdersModule } from './orders/orders.module.js';
import { OrderItemsModule } from './order_items/order_items.module.js';
import { PaymentsModule } from './payments/payments.module.js';
import { ShipmentsModule } from './shipments/shipments.module.js';
import { BookAuthorsModule } from './book_authors/book_authors.module.js';
import { UsersModule } from './users/users.module.js';
import { RolesModule } from './roles/roles.module.js';
import { PermissionsModule } from './permissions/permissions.module.js';

import { config } from 'dotenv';
import { Authors } from './authors/entities/author-entity.js';
import { BookAuthor } from './book_authors/entities/book_authors-entity.js';
import { Books } from './books/entities/book-entity.js';
import { Category } from './categories/entities/categories-entity.js';
import { Customer } from './customers/entities/customer.entity.js';
import { CustomerAddress } from './customer_addresses/entities/customer-address.entity.js';
import { OrderItem } from './order_items/entities/order-item.entity.js';
import { Orders } from './orders/entities/oders-entity.js';
import { Payment } from './payments/entities/payment.entity.js';
import { Permission } from './permissions/entities/permission.entity.js';
import { RolePermission } from './permissions/entities/role-permission.entity.js';
import { Publisher } from './publishers/entities/publishers-entity.js';
import { Role } from './roles/entities/role-entity.js';
import { UserRole } from './roles/entities/user-role.entity.js';
import { Shipment } from './shipments/entities/shipment.entity.js';

config();

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      entities: [
        Customer,
        CustomerAddress,
        Category,
        Publisher,
        Books,
        Authors,
        BookAuthor,
        Orders,
        OrderItem,
        Payment,
        Shipment,
        Role,
        UserRole,
        Permission,
        RolePermission,
      ],
      synchronize: false,
    }),
    AuthorsModule,
    CategoriesModule,
    BooksModule,
    CustomersModule,
    CustomerAddressesModule,
    PublishersModule,
    BookAuthorsModule,
    OrdersModule,
    OrderItemsModule,
    PaymentsModule,
    ShipmentsModule,
    RolesModule,
    PermissionsModule,
    AuthModule,
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}