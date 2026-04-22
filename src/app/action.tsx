// "use server";

// const action = async (prevState: any, queryData: FormData) => {
//   const name = queryData.get("name") as string;

//   /// Validate the name | you can use zod for validation
//   if (!name || name.trim() === "") {
//     return {
//       name: "",
//       error: "Name is required",
//       status: false,
//     };
//   }

//   /// Save the name to the database

//   return {
//     name: "",
//     error: "",
//     status: true,
//   };
// };

// export default action;

"use server";

export async function addToCart(prevState: any, queryData: any) {
  const itemID = queryData.get("itemID");
  if (itemID === "1") {
    return "Added to cart";
  } else {
    return "Couldn't add to cart: the item is sold out.";
  }
}
