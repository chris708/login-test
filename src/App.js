import tdLogo from './transdyne-01.svg';
import bgimg from './Hero-image-V1.png';
import './App.css';
import { Button, Col, Row } from "antd";
import { useEffect } from "react";

function App() {
  useEffect(() => {
      document.body.classList.toggle("no-scroll", !(window.innerWidth <= 767));
  }, []);
  // return (
  //   <div className="App">
  //     <header className="App-header">
  //       <img src={logo} className="App-logo" alt="logo" />
  //       <p>
  //         Edit <code>src/App.js</code> and save to reload.
  //       </p>
  //       <a
  //         className="App-link"
  //         href="https://reactjs.org"
  //         target="_blank"
  //         rel="noopener noreferrer"
  //       >
  //         Learn React
  //       </a>
  //     </header>
  //   </div>
  // );

  return (
    <Row className="row">
      <Col
        xs={24}
        sm={24}
        md={14}
        lg={14}
        xl={14}
        className="left-col"
        style={{ 
          backgroundSize: "contain",
          backgroundImage: `url(${bgimg})`,
          backgroundColor: "#f0f4f8",
           }}></Col>

      <Col
        xs={24}
        sm={24}
        md={10}
        lg={10}
        xl={10}
        className="right-col"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center"
        }}>
        {/* <TDLogo className="login-logo" style={{marginBottom:"2.5rem"}}/> */}
        <img src={tdLogo} className="login-logo" style={{marginBottom:"2.5rem"}} alt="logo" />
        <div className="wrap-text font-1212">
          Revolutionizing Healthcare Documentation with Virtual Scribing Solution
        </div>
        <Button
          type="primary"
          //onClick={onLogin} className="button-login"
          >
          Login
        </Button>
      </Col>
    </Row>
  );
}

export default App;
