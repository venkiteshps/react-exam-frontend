import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div>
        <Navbar bg="primary" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">Employee</Navbar.Brand>
          <Nav className="me-auto">
            <Link to={'/details'}><a href="">Details</a>   </Link>         
            <Nav.Link href="#pricing"></Nav.Link>
          </Nav>
        </Container>
      </Navbar>


      
    </div>
  )
}

export default Header
