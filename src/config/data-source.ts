import { config } from "dotenv";
import { DataSource } from "typeorm";
import { Authors } from "../authors/entities/author-entity.js";
import { BookAuthor } from "../book_authors/entities/book_authors-entity.js";
import { Books } from "../books/entities/book-entity.js";
import { Category } from "../categories/entities/categories-entity.js";
import { Customer } from "../customers/entities/customer.entity.js";
import { CustomerAddress } from "../customer_addresses/entities/customer-address.entity.js";
import { OrderItem } from "../order_items/entities/order-item.entity.js";
import { Orders } from "../orders/entities/oders-entity.js";
import { Payment } from "../payments/entities/payment.entity.js";
import { Permission } from "../permissions/entities/permission.entity.js";
import { RolePermission } from "../permissions/entities/role-permission.entity.js";
import { Publisher } from "../publishers/entities/publishers-entity.js";
import { Role } from "../roles/entities/role-entity.js";
import { UserRole } from "../roles/entities/user-role.entity.js";
import { Shipment } from "../shipments/entities/shipment.entity.js";

config();
export default new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432", 10),
  username: process.env.DB_USERNAME || "",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_DATABASE || "",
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
  migrations: ["dist/migrations/*.js"],
  synchronize: false,
});