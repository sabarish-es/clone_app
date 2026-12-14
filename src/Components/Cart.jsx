function Cart({ title, price = 0, children}) {
 return (
 <div
 style={{
 border: '1px solid #ccc',
 borderRadius: 8,
 padding: 16,
 width: 220,
 }}
 >
 <h3>{title}</h3>
 <p>Price: Rs. {price}</p>

 {children}
 </div>
 );
}
export default Cart;
