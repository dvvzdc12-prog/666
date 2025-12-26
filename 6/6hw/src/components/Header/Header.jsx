import { Link } from "react-router-dom"

import { cartStore, categoryStore } from "../../store/store"

import "./header.scss"

export const totalSum = (carts) => {
  return carts.reduce((acc, obj) => {
    return acc + obj.count
  }, 0)
}

const Header = () => {
  const categories = categoryStore((s) => s.category)
  const carts = cartStore((s) => s.cartList)

  const total =
    totalSum(carts) < 1
      ? null
      : totalSum(carts) > 9
      ? "9+"
      : totalSum(carts)

  return (
    <header className="header">
      <div className="container header-container">
        <h1 className="header-logo">
          <Link to={"/"}>SHOP</Link>
        </h1>

        <nav className="header-nav">
          <Link className="header-nav-link" to={"/"}>
            home
          </Link>

          {categories.map((item) => (
            <Link
              className="header-nav-link"
              to={`category/${item}`}
              key={item}
            >
              {item}
            </Link>
          ))}

          {total && (
            <Link className="header-nav-link" to={"/cart"}>
              cart{" "}
              <strong
                style={{
                  color: "white",
                  backgroundColor: "blue",
                  padding: "2px",
                  borderRadius: "3px",
                }}
              >
                {total}
              </strong>
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header
