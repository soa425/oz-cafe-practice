import { useContext } from "react";
import { MenuContext } from "../context/menuContext";
import { CartContext } from "../context/cartContext";

function Menu() {
  const { menu } = useContext(MenuContext);
  const { addToCart } = useContext(CartContext);

  return (
    <div>
      {Object.entries(menu).map(([category, items]) => (
        <div key={category}>
          <h2>{category}</h2>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <img src={item.img} alt={item.name} width="80" />
                <div>
                  <strong>{item.name}</strong> - {item.price}원
                  <p>{item.description}</p>
                  <button onClick={() => addToCart(item)}>장바구니 담기</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default Menu;

// import { useState, useContext } from "react";
// import Item from "./Item";
// import OrderModal from "./OrderModal";
// import { MenuContext } from "../context/menuContext";
// import { CartContext } from "../context/cartContext";

// function Menu() {
//   const { menu } = useContext(MenuContext);
//   const { cart, setCart } = useContext(CartContext);

//   const [modalOn, setModalOn] = useState(false);
//   const [modalMenu, setModalMenu] = useState(null);

//   if (!menu) {
//     return (
//       <div style={{ textAlign: "center", margin: "80px" }}>
//         메뉴 정보가 없어요!
//       </div>
//     );
//   }

//   const categories = Object.keys(menu);

//   return (
//     <>
//       {categories.map((category) => (
//         <section key={category}>
//           <h2>{category}</h2>
//           <ul className="menu">
//             {menu[category].map((item) => (
//               <Item
//                 key={item.name}
//                 item={item}
//                 clickHandler={() => {
//                   setModalMenu(item);
//                   setModalOn(true);
//                 }}
//               />
//             ))}
//           </ul>
//         </section>
//       ))}

//       {modalOn && (
//         <OrderModal
//           modalMenu={modalMenu}
//           setModalOn={setModalOn}
//           cart={cart}
//           setCart={setCart}
//         />
//       )}
//     </>
//   );
// }

// export default Menu;

// import { useState } from "react";
// // import Item from "./Item";
// // import OrderModal from "./OrderModal";

// // function Menu({ menu, cart, setCart }) {
// //   const [modalOn, setModalOn] = useState(false);
// //   const [modalMenu, setModalMenu] = useState(null);
// //   if (!menu)
// //     return (
// //       <div style={{ textAlign: "center", margin: "80px" }}>
// //         메뉴 정보가 없어요!
// //       </div>
// //     );

// //   const categorys = Object.keys(menu);
// //   return (
// //     <>
// //       {categorys.map((category) => {
// //         return (
// //           <section key={category}>
// //             <h2>{category}</h2>
// //             <ul className="menu">
// //               {menu[category].map((item) => (
// //                 <Item
// //                   key={item.name}
// //                   item={item}
// //                   clickHandler={() => {
// //                     setModalMenu(item);
// //                     setModalOn(true);
// //                   }}
// //                 />
// //               ))}
// //             </ul>
// //           </section>
// //         );
// //       })}
// //       {modalOn ? (
// //         <OrderModal
// //           modalMenu={modalMenu}
// //           setModalOn={setModalOn}
// //           cart={cart}
// //           setCart={setCart}
// //         />
// //       ) : null}
// //     </>
// //   );
// // }

// // export default Menu;
