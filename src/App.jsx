import React from "react"
import AppHeader from "../components/AppHeader"
import AppMain from "../components/AppMain"
import AppFooter from "../components/AppFooter"

function App() {
  const username = "Pippo"
  const nationality = "usa"
  // const nationality = "italiano"

  return (
    // <React.Fragment> si scrive <> ora
    <>
      <AppHeader />
      <AppMain />
      <AppFooter />
    </>
    // </React.Fragment> si scrive </> ora
  )
}

export default App
