export class Product {
    constructor(data) {
        this.id = data.ProductID;
        this.name = data.ProductName;
        this.price = Number(data.UnitPrice);
        this.stock = data.UnitsInStock;
        this.reorderLevel = data.ReorderLevel;
        this.discontinued = data.Discontinued;
        this.category = data.Category?.CategoryName ?? '-';
        this.supplier = data.Supplier?.CompanyName ?? '-';
    }

    needsReorder() {
        return !this.discontinued && this.stock <= this.reorderLevel;
    }

    get stockValue() {
        return this.price * this.stock;
    }
}