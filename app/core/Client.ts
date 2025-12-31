export default class Client {
  public constructor(
    public id: number | null = null,
    public name: string,
    public age: number
  ) {}

  public static getEmptyClient(): Client {
    return new Client(null, "", 0);
  }
}
