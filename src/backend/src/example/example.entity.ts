import {Entity, Column, PrimaryColumn} from 'typeorm';

@Entity({
    name: 'game'
})
export class ExampleEntity {
    @PrimaryColumn()
    id: number;

    @Column()
    title: string;

    @Column()
    developer: string;

    @Column()
    publisher: string;

    @Column()
    language: string;

    @Column()
    tagsStr: string;

    @Column()
    originalDescription: string;
}