export class Task {
  constructor(data) {
    this.id = crypto.randomUUID();
    this.title = data.title;
    this.description = data.description;
    this.source = data.source;
    this.risk = data.risk || "Medium";
    this.exposure = data.exposure || 50;
    this.status = "Open";
  }
}
