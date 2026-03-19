class Book {
  constructor(title, rating) {
    this.title = title;
    this.rating = rating;
  }
  describe() {
    return `${this.title} has a rating of ${this.rating}`;
  }
}

const b1 = new Book("Node Basics", 4.2);
console.log(b1.describe());