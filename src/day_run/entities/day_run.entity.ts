import { FixedRun } from "src/fixed_run/entities/fixed_run.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity()
export class DayRun {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  day: string;

@OneToMany(() => FixedRun, fixed => fixed.dayRun, {
  cascade: true,
})
fixedRuns: FixedRun[];
  
  @Column("float")
  km_traveled: number;

  @Column("float")
  fuel_cost: number;

  @Column("float")
  invoicing: number;

  @Column("float")
  estimated_profit: number;

  @Column("float")
  estimated_maintenance_cost: number;
}
