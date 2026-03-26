def calculate_total(items, db):
    total = 0

    for item in items:
        product = db.query(models.Product).filter(
            models.Product.id == item.product_id
        ).first()

        if not product:
            continue

        total += product.unit_price * item.quantity

    return total