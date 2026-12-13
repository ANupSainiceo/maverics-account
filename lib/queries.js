const ORDER = `
  id name processedAt cancelledAt financialStatus statusPageUrl
  totalPrice { amount currencyCode }
  lineItems(first: 20) { nodes { title quantity variantId image { url altText } price { amount currencyCode } } }
  fulfillments(first: 10) { nodes { status latestShipmentStatus createdAt estimatedDeliveryAt trackingInformation { number url company } } }
`;
export const ORDERS = `query Orders {
  customer { firstName orders(first: 50, sortKey: PROCESSED_AT, reverse: true) { nodes { ${ORDER} } } }
}`;
export const ORDER_DETAIL = `query OrderDetail($id: ID!) {
  order(id: $id) { ${ORDER} shippingAddress { formatted } }
}`;
export const PROFILE = `query Profile {
  customer { firstName lastName emailAddress { emailAddress } phoneNumber { phoneNumber } defaultAddress { id phoneNumber } id metafield(namespace: "custom", key: "mobile") { value } }
}`;
export const ADDRESSES = `query Addresses {
  customer { defaultAddress { id } addresses(first: 20) { nodes { id formatted } } }
}`;
export const UPDATE_PROFILE = `mutation UpdateProfile($input: CustomerUpdateInput!) {
  customerUpdate(input: $input) { userErrors { message } }
}`;
export const ADD_ADDRESS = `mutation AddAddress($address: CustomerAddressInput!, $defaultAddress: Boolean) {
  customerAddressCreate(address: $address, defaultAddress: $defaultAddress) { userErrors { message } }
}`;
export const DELETE_ADDRESS = `mutation DeleteAddress($addressId: ID!) {
  customerAddressDelete(addressId: $addressId) { userErrors { message } }
}`;
export const DEFAULT_ADDRESS = `mutation DefaultAddress($addressId: ID!) {
  customerAddressUpdate(addressId: $addressId, defaultAddress: true) { userErrors { message } }
}`;
export const ME = `query Me {
  customer { firstName lastName }
}`;
export const UPDATE_PHONE = `mutation UpdatePhone($addressId: ID!, $address: CustomerAddressInput) {
  customerAddressUpdate(addressId: $addressId, address: $address) { userErrors { message } }
}`;
export const WISHLIST = `query Wishlist {
  customer { id metafield(namespace: "custom", key: "wishlist") { value } items: metafield(namespace: "custom", key: "wishlist_items") { value } }
}`;
export const SET_WISHLIST = `mutation SetWishlist($metafields: [MetafieldsSetInput!]!) {
  metafieldsSet(metafields: $metafields) { userErrors { message } }
}`;
export const CLEAR_WISHLIST = `mutation ClearWishlist($metafields: [MetafieldIdentifierInput!]!) {
  metafieldsDelete(metafields: $metafields) { userErrors { message } }
}`;
export const VIEWED = `query Viewed {
  customer { id metafield(namespace: "custom", key: "recently_viewed") { value } items: metafield(namespace: "custom", key: "viewed_items") { value } }
}`;
