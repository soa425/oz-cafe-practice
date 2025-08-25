import { createContext, useState } from "react";

// Context 생성     // 환경을 만듦
const cartContext = createContext();

// Provider 컴포넌트
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // 장바구니 추가
  function addToCart(item) {
    setCart([...cart, item]);
  }

  // 장바구니 제거
  function removeFromCart(id) {
    setCart(cart.filter((el) => el.id !== id));
  }

  return (
    <cartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </cartContext.Provider>
  );
}

// 다른 컴포넌트에서 불러쓸 수 있도록 Context도 export
export default cartContext;




// import { createContext, useState } from "react";

// const cartContext = createContext(); 
//                     // 환경을 만들다.
// export function CartProvider(){
//                   // 제공함수자
//     const [cart, setCart] = useState([]);
//     // 상태변수 //상태 변경 함수 //상태를 만들다
//     function addToCart (item){ 
//     // 아이템을 장바구니에 추가하는 기능 
//         setCart([...cart,item])  // ...cart 기존배열 유지
//     } // 상태 변경함수 카트에 새로운 아이템 추가
//    function removeFromCart (id){
//             //카드로 ~부터 해당 아이디확인후 제거 기능
//     setCart(cart.filter((el) => el.id !== id)) 
//       // 배열에있는 아이템들을 필터링하기 위한 기능 //el,id 서로 비교해서 다르면 남김 같은 뺌
//    }
// }

// export default Cart;