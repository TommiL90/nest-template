export class Todo {
  constructor(
    public readonly id: string,
    public title: string,
    public description: string | undefined,
    public isCompleted: boolean,
    public readonly createdAt: Date,
  ) {}
}
