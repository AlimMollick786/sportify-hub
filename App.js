// import { BrowserRouter as Router } from "react-router-dom";
// import { ChakraProvider } from "@chakra-ui/react"; // Import Chakra UI provider
// import AppRoutes from "./routes";

// function App() {
//   return (
//     <ChakraProvider>
//       <Router>
//         <AppRoutes />
//       </Router>
//     </ChakraProvider>
//   );
// }

// export default App;

// import { Container, Row, Col, Button,Card,Stack,Form,InputGroup, FloatingLabel } from 'react-bootstrap';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { useState } from 'react';
// import FormRange from 'react-bootstrap/esm/FormRange';

// function App() {
//   const[email,setEmail] = useState('');
//   const[password,setPassword] = useState('');
//   const[address,setAddress] = useState('');
//   const[fruit,setFruit] = useState('Select any fruit');
//   const[value,setValue] = useState(0)
//   const[check,setCheck] = useState('')
//   const[radio,setRadio] = useState('')

//   const handleSelectChange = (e) =>{
//     setFruit(e.target.value)
//   }
//     const emailChange = (e) =>{
//        setEmail(e.target.value)
//     }
//     const passwordChange = (e) =>{
//       setPassword(e.target.value)
//    }
//    const area = (e) =>{
//     setAddress(e.target.value)
//  }
 

//    const submitHere = (e) =>{
//     e.preventDefault();
//     console.log("the message is ",{email,password,address,fruit})
//    }
//   return(
//     <Container  className='d-flex justify-content-center h4 p-4 align-items-center flex-column bg-info mt-5'>
//       <Form className='bg-warning p-4' onSubmit={submitHere}>
//           <Form.Group className='my-3'>
//             <Form.Label>email</Form.Label>
//             <Form.Control 
//             type='email'
//             placeholder='Enter your email'
//             value={email}
//             required
//             onChange={emailChange}
//             size='lg'
           
//             // plaintext
//             />
//             <Form.Text id='email' className='text-danger' plaintext>Enter the email</Form.Text>
//           </Form.Group>
//           <Form.Group className='my-3'>
//             <FloatingLabel label='Password'>
//             <Form.Control 
//             type='password'
//             placeholder='Enter your password'
//             value={password}
//             required
//             onChange={passwordChange}
//             size='lg'
            
            
//             />

//             </FloatingLabel>
//           <Form.Text id='password' className='text-danger' plaintext>Enter the password</Form.Text>

//           </Form.Group>
//           <Form.Group>
//             <Form.Label>
//               Enter the Address: 
//             </Form.Label>
//             <FloatingLabel label='enter the address'>
//             <Form.Control 
//             placeholder='enter the address'
//             required
//             as='textarea'
//             rows={5}
//             onChange={area}
//             />

//             </FloatingLabel>
//                         <Form.Text id='area' className='text-danger' plaintext>Enter the address</Form.Text>

            
//           </Form.Group>
//           <Form.Group>
//             <Form.Select value={fruit} onChange={handleSelectChange}>
//               <option>Select the value</option>
//               <option value="mango">Mango</option>
//               <option value="banana">banana</option>
//               <option value="apple">apple</option>
//               <option value="grapes">grapes</option>

//             </Form.Select>
//           </Form.Group>
//           <Form.Text >Select your favoruites: </Form.Text>
//           <Form.Group>
//             <Form.Check
//             inline
//             type='checkbox'
//             label='cake'
//             name='eating'
//             value={check}
//             onChange={()=>{
//               setCheck("cake")
//             }}
//             />
//                         <Form.Check
//                         inline
//             type='checkbox'
//             label='chocolate'
//             name='eating'
//             value={check}
//             onChange={()=>{
//               setCheck("chocolate")
//             }}

//             />
//             <Form.Check
//             inline
//             type='checkbox'
//             label='ice cream'
//             name='eating'
//             value={check}
//             onChange={()=>{
//               setCheck("ice cream")
//             }}

//             />

//           </Form.Group>
//           <Form.Text >Select your Gender: </Form.Text>

//           <Form.Group className='d-flex mt-2 gap-5'>
//             <Form.Check
//             type='radio'
//             label='Male'
//             name='Gender'
//             value={radio}
//             onChange={()=>{
//               setRadio("Male")
//             }}

//             />
//             <Form.Check
//             type='radio'
//             label='Female'
//             name='Gender'
//             checked
//             disabled
//             value={radio}
//             onChange={()=>{
//               setRadio("Female")
//             }}

//             />

//           </Form.Group>
//           <Form.Group >
//             <FormRange value={value} onChange={(event)=>{
//               setValue(event.target.value)
//             }} />
//           </Form.Group>
//             <Form.Text>{email}</Form.Text><br />
//             <Form.Text>{password}</Form.Text><br />
//             <Form.Text>{address}</Form.Text><br />
//             <Form.Text>{fruit}</Form.Text><br />
//             <Form.Text>{value}</Form.Text><br />
//             <Form.Text>{check}</Form.Text><br />
//             <Form.Text>{radio}</Form.Text><br />

//           <Button  className=' mt-4 h4 px-5 text-center' type='Submit' >Submit</Button>

//       </Form>
//       <InputGroup size="sm" className="mb-3"> 
// 				<InputGroup.Text id="inputID1">@</InputGroup.Text> 
// 				<Form.Control 
// 					placeholder="Username"
// 					aria-label="Username"
// 					aria-describedby="inputID1"
// 				/> 
// 			</InputGroup> 

// 			{/* Email Input */}
// 			<InputGroup className="mb-3"> 
// 				<Form.Control 
// 					placeholder="Email"
// 					aria-label="Email"
// 					aria-describedby="inputID2"
// 				/> 
// 				<InputGroup.Text id="inputID2">@example.com</InputGroup.Text> 
// 			</InputGroup> 

// 			{/* URL Input */}
// 			<Form.Label htmlFor="basic-url">Your URL</Form.Label> 
// 			<InputGroup className="mb-3"> 
// 				<InputGroup.Text id="inputID3">https:</InputGroup.Text> 
// 				<Form.Control 
// 					id="basic-url"
// 					placeholder="url"
// 					aria-label="url"
// 					aria-describedby="inputID3"
// 				/> 
// 				<InputGroup.Text id="inputID3">.com</InputGroup.Text> 
// 			</InputGroup> 

// 			{/* Technology Selection */}
// 			<Form.Label>Select Technology</Form.Label> 
// 			<InputGroup className="mb-3"> 
// 				<InputGroup.Checkbox aria-label="HTML" /> 
// 				<Form.Control placeholder="HTML" aria-label="HTML" /> 
// 				<InputGroup.Checkbox aria-label="CSS" /> 
// 				<Form.Control placeholder="CSS" aria-label="CSS" /> 
// 				<InputGroup.Checkbox aria-label="JavaScript" /> 
// 				<Form.Control placeholder="JavaScript" aria-label="JavaScript" /> 
// 			</InputGroup> 

// 			{/* Gender Selection */}
// 			<Form.Label>Select Gender</Form.Label> 
// 			<InputGroup size="sm" className="mb-3"> 
// 				<InputGroup.Radio aria-label="male" /> 
// 				<Form.Control placeholder="Male" aria-label="male" /> 
// 				<InputGroup.Radio aria-label="female" /> 
// 				<Form.Control placeholder="Female" aria-label="female" /> 
// 			</InputGroup> 

// 			{/* Multiple Inputs */}
// 			<Form.Label>Multiple Inputs</Form.Label> 
// 			<InputGroup className="mb-3"> 
// 				<InputGroup.Text>First and Last Name</InputGroup.Text> 
// 				<Form.Control aria-label="First name" /> 
// 				<Form.Control aria-label="Last name" /> 
// 			</InputGroup>
//     </Container>

   
//   )
// }

// export default App;


// import { Container, Row, Col, Button, Card, Stack, Form, InputGroup, FloatingLabel } from 'react-bootstrap';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { useState } from 'react';
// import FormRange from 'react-bootstrap/esm/FormRange';

// function App() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [address, setAddress] = useState('');
//   const [fruit, setFruit] = useState('Select any fruit');
//   const [value, setValue] = useState(0);
//   const [check, setCheck] = useState('');
//   const [radio, setRadio] = useState('');

//   const handleSelectChange = (e) => {
//     setFruit(e.target.value);
//   };
  
//   const submitHere = (e) => {
//     e.preventDefault();
//     console.log("the message is ", { email, password, address, fruit });
//   };

//   return (
//     <Container fluid className='d-flex justify-content-center h4 p-4 align-items-center flex-column bg-info mt-5'>
//       <Form className='bg-warning p-4' onSubmit={submitHere}>
//         <Form.Group className='my-3'>
//           <FloatingLabel controlId='floatingEmail' label='Enter your email'>
//             <Form.Control 
//               type='email' 
//               placeholder='Enter your email' 
//               value={email} 
//               required 
//               onChange={(e) => setEmail(e.target.value)}
//               size='lg' 
//             />
//           </FloatingLabel>
//         </Form.Group>
        
//         <Form.Group className='my-3'>
//           <FloatingLabel controlId='floatingPassword' label='Enter your password'>
//             <Form.Control 
//               type='password' 
//               placeholder='Enter your password' 
//               value={password} 
//               required 
//               onChange={(e) => setPassword(e.target.value)}
//               size='lg' 
//             />
//           </FloatingLabel>
//         </Form.Group>

//         <Form.Group>
//           <FloatingLabel controlId='floatingAddress' label='Enter your address'>
//             <Form.Control 
//               placeholder='Enter your address' 
//               required 
//               as='textarea' 
//               rows={5} 
//               onChange={(e) => setAddress(e.target.value)}
//             />
//           </FloatingLabel>
//         </Form.Group>

//         <Form.Group>
//           <FloatingLabel controlId='floatingFruit' label='Select a fruit'>
//             <Form.Select value={fruit} onChange={handleSelectChange}>
//               <option>Select the value</option>
//               <option value='mango'>Mango</option>
//               <option value='banana'>Banana</option>
//               <option value='apple'>Apple</option>
//               <option value='grapes'>Grapes</option>
//             </Form.Select>
//           </FloatingLabel>
//         </Form.Group>

//         <Form.Group>
//           <FormRange value={value} onChange={(event) => setValue(event.target.value)} />
//         </Form.Group>

//         <Button className='mt-4 h4 px-5 text-center' type='submit'>Submit</Button>
//       </Form>

//       {/* Floating Labels for Input Group Fields */}
//       <InputGroup size='sm' className='mb-3'>
//         <InputGroup.Text id='inputID1'>@</InputGroup.Text>
//         <FloatingLabel controlId='floatingUsername' label='Username'>
//           <Form.Control placeholder='Username' aria-label='Username' aria-describedby='inputID1' />
//         </FloatingLabel>
//       </InputGroup>
      
//       <InputGroup className='mb-3'>
//         <FloatingLabel controlId='floatingEmailInput' label='Email'>
//           <Form.Control placeholder='Email' aria-label='Email' aria-describedby='inputID2' />
//         </FloatingLabel>
//         <InputGroup.Text id='inputID2'>@example.com</InputGroup.Text>
//       </InputGroup>

//       <Form.Label htmlFor='basic-url'>Your URL</Form.Label>
//       <InputGroup className='mb-3'>
//         <InputGroup.Text id='inputID3'>https:</InputGroup.Text>
//         <FloatingLabel controlId='floatingURL' label='URL'>
//           <Form.Control id='basic-url' placeholder='URL' aria-label='URL' aria-describedby='inputID3' />
//         </FloatingLabel>
//         <InputGroup.Text>.com</InputGroup.Text>
//       </InputGroup>
//     </Container>
//   );
// }

// export default App;

// import { Accordion, Card, Button, Alert,Badge, Breadcrumb, Stack, ButtonGroup, CloseButton } from 'react-bootstrap';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { useState } from 'react';

// function App() {
// const[alert,showAlert] = useState(false)
//   return (
//     <div>
//       {alert && (
//         <Alert variant='success' style={{width:"42rem"}}>
//           <Alert.Heading>
//             hello there
//           </Alert.Heading>
//         </Alert>
//       )}
//       <Breadcrumb className='bg-info p-4 '>
//       <Breadcrumb.Item href='#'>
//       dashboard
//       </Breadcrumb.Item>
//       <Breadcrumb.Item href='#' >
//       list
//       </Breadcrumb.Item>
//       <Breadcrumb.Item href='#' >
//       that
//       </Breadcrumb.Item>
//       </Breadcrumb>
//       <Accordion defaultActiveKey="1">
//         <Accordion.Item eventKey="1">
//           <Accordion.Header>Click me to toggle</Accordion.Header>
//           <Accordion.Body>
//             <Card>
//               <Card.Body>
//               Here it is
//               <Badge variant="danger" className='bg-danger'>
//                 ok
//               </Badge>
//               </Card.Body>
//             </Card>
//             <Card>
//               <Card.Body>
//               Here it is
//               </Card.Body>
//             </Card>
//             <Card>
//               <Card.Body>
//               Here it is
//               </Card.Body>
//             </Card>

            
//           </Accordion.Body>
//         </Accordion.Item>
//         <Accordion.Item eventKey="0">
//           <Accordion.Header>Click me to toggle</Accordion.Header>
//           <Accordion.Body>
//             <Card>
//               <Card.Body>
//               Here it is
//               <Badge pill variant='info'>
//                 there will be
//               </Badge>
//               </Card.Body>
//             </Card>
//             <Card>
//               <Card.Body>
//               Here it is
//               </Card.Body>
//             </Card>
//             <Card>
//               <Card.Body>
//               Here it is
//               </Card.Body>
//             </Card>

            
//           </Accordion.Body>
//         </Accordion.Item>
//         <Accordion.Item eventKey="1">
//           <Accordion.Header>Click me to toggle</Accordion.Header>
//           <Accordion.Body>
//             <Card>
//               <Card.Body>
//               Here it is
//               </Card.Body>
//             </Card>
//             <Card>
//               <Card.Body>
//               Here it is
//               <button onClick={()=>showAlert(true)}>Click here</button>
//               </Card.Body>
//             </Card>
//             <Card>
//               <Card.Body>
//                 here it is
//               <CloseButton />
//               </Card.Body>
//             </Card>

            
//           </Accordion.Body>
//         </Accordion.Item>

//       </Accordion>
//       <Stack direction="horizontal" spacing={2}>
//         <ButtonGroup aria-label='enter here'>
//           <Button variant='info'>
//             Click here
//           </Button>
//           <Button variant='danger'>
//             Click here
//           </Button>
//           <Button variant='primary'>
//             Click here
//           </Button>

//         </ButtonGroup>
//         <ButtonGroup aria-label='enter here'>
//           <Button variant='info'>
//             Click here
//           </Button>
//           <Button variant='danger'>
//             Click here
//           </Button>
//           <Button variant='primary'>
//             Click here
//           </Button>

//         </ButtonGroup>
//         <ButtonGroup  aria-label='here is is'>
//           <Button variant='outline-primary ' size='lg'>Click here</Button>
//           <Button variant='outline-danger' size='md'>Click here</Button>
//           <Button variant='outline-info' size='sm'>Click here</Button>
//           <Button variant='outline-warning' size='lg'>Click here</Button>

//         </ButtonGroup>

//       </Stack>
//     </div>
//   );
// }

// export default App;

// TodoList.js

import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import AppNavbar from "./components/core/navbar"; // Correct path
import AppRoutes from "./routes";

const App = () => {
  return (
    <Router>
      <AppNavbar /> {/* Navbar remains constant */}
      <AppRoutes />
    </Router>
  );
};

export default App;
