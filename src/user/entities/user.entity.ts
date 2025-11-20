import { Key } from 'src/keys/entities/key.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  isActive: boolean;

  @Column('simple-array')
  roles: string[];

  @OneToMany(() => Key, (key) => key.user)
  keys: Key[];
}
