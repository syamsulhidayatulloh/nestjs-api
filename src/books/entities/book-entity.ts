import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from "typeorm";
import { Category } from "../../categories/entities/categories-entity.js";
import { Publisher } from "../../publishers/entities/publishers-entity.js";

@Entity({ name: 'books' })
export class Books {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'uuid', nullable: true })
    category_id: string | null;

    @Column({ type: 'uuid', nullable: true })
    publisher_id: string | null;

    @Column({ type: 'varchar', length: 100 })
    title: string;

    @Column({ type: 'varchar', length: 100, unique: true })
    isbn: string;

    @Column({ type: 'int', default: 0 })
    publishedYear: number;

    @Column({ type: 'boolean', default: true })
    isAvailable: boolean;

    //stock
    @Column({ type: 'int', default: 0 })
    stock: number;

    @ManyToOne(() => Category)
    @JoinColumn({ name: 'category_id' })
    category: Category;

    @ManyToOne(() => Publisher)
    @JoinColumn({ name: 'publisher_id' })
    publisher: Publisher;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @DeleteDateColumn({ name: 'deleted_at' })
    deletedAt: Date;
}