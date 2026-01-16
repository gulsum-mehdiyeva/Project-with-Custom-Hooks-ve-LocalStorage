import React, { useState, useEffect, useRef } from 'react';
import { Form, FormGroup, Label, Input, Button } from 'reactstrap';
import { useHistory } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';

const initialForm = {
  email: '',
  password: '',
};

export default function Login() {
  const [form, setForm] = useState({
    ...initialForm,
    email: localStorage.getItem('email') || '',
  });
  const history = useHistory();

  const handleChange = (event) => {
    let { name, value, type } = event.target;
    value = type === 'checkbox' ? event.target.checked : value;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (form.email.length === 0 || form.password.length === 0) return;

    axios
      .get('https://6540a96145bedb25bfc247b4.mockapi.io/api/login')
      .then((res) => {
        const user = res.data.find(
          (item) => item.email === form.email && item.password === form.password
        );

        if (user) {
          setForm(initialForm);
          localStorage.setItem('email', form.email);
          history.push('/main');
          toast.success(`Merhaba ${user.name}, tekrar hoş geldin.`);
        } else {
          history.push('/error');
          toast.error('Girdiğiniz bilgilerle bir kullanıcı bulamadık.');
        }
      });
  };

  return (
    <Form onSubmit={handleSubmit}>
      <FormGroup>
        <Label for="exampleEmail">Email</Label>
        <Input
          id="exampleEmail"
          name="email"
          type="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          data-testid="email-input"
          autoFocus={!localStorage.getItem('email')}
        />
      </FormGroup>

      <FormGroup>
        <Label for="examplePassword">Password</Label>
        <Input
          id="examplePassword"
          name="password"
          type="password"
          placeholder="Enter your password"
          value={form.password}
          onChange={handleChange}
          data-testid="password-input"
          autoFocus={localStorage.getItem('email')}
        />
      </FormGroup>

      <FormGroup className="text-center p-4">
        <Button
          color="primary"
          disabled={form.email.length === 0 || form.password.length === 0}
        >
          Sign In
        </Button>
      </FormGroup>
    </Form>
  );
}
