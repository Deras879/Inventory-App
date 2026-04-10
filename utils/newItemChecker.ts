export function checkNewItem(itemData: {
  name: string;
  description: string;
  quantity: number;
  price: number;
}) {
  const errors = {
    name: "",
    description: "",
    quantity: "",
    price: "",
  };
  errors.name = itemData.name.trim() === "" ? "Name is required." : "";
  errors.description =
    itemData.description.trim() === "" ? "Description is required." : "";

  if (itemData.quantity <= 0) {
    errors.quantity = "Quantity must be greater than 0.";
  } else if (!Number.isInteger(itemData.quantity)) {
    errors.quantity = "Quantity must be an integer.";
  }

  if (itemData.price.toString().includes(",")) {
    errors.price = "Price must use a dot (.) as the decimal separator.";
  }
  //multiple dos verifications for price to ensure it is a valid number
  if (isNaN(itemData.price)) {
    errors.price = "Price must be a valid number.";
  } else if (itemData.price <= 0) {
    errors.price = "Price must be greater than 0.";
  } else if (!/^\d+(\.\d{1,2})?$/.test(itemData.price.toString())) {
    errors.price = "Price must be a valid number with up to 2 decimal places.";
  }
  return errors;
}
