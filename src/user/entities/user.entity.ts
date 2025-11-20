import { Key } from 'src/keys/entities/key.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text')
  name: string;

  @Column('text')
  email: string;

  @Column('boolean')
  isActive: boolean;

  @Column('simple-array')
  roles: string[];

  @OneToMany(() => Key, (key) => key.user)
  keys: Key[];
}
