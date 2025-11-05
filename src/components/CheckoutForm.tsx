import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, Form, FormGroup, Label, Input } from 'reactstrap';

type FormData = { name: string; address: string; phone: string; note?: string };

export default function CheckoutForm({ onSubmit }: { onSubmit: (v: FormData) => void }) {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormGroup>
        <Label for="name">Họ tên</Label>
        <Input id="name" {...register('name', { required: true })} />
        {errors.name && <small className="text-danger">Bắt buộc</small>}
      </FormGroup>
      <FormGroup>
        <Label for="address">Địa chỉ</Label>
        <Input id="address" {...register('address', { required: true })} />
        {errors.address && <small className="text-danger">Bắt buộc</small>}
      </FormGroup>
      <FormGroup>
        <Label for="phone">Số điện thoại</Label>
        <Input id="phone" {...register('phone', { required: true })} />
        {errors.phone && <small className="text-danger">Bắt buộc</small>}
      </FormGroup>
      <FormGroup>
        <Label for="note">Ghi chú</Label>
        <Input id="note" {...register('note')} />
      </FormGroup>
      <Button color="success" type="submit">Thanh toán</Button>
    </Form>
  );
}
