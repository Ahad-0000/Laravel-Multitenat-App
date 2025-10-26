import InputError from '@/Components/InputError'
import InputLabel from '@/Components/InputLabel'
import PrimaryButton from '@/Components/PrimaryButton'
import TextInput from '@/Components/TextInput'
import Authenticated from '@/Layouts/AuthenticatedLayout'
import { Head, useForm } from '@inertiajs/react'
import React from 'react'

const Create = ({auth}) => {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        domain_name: '',
        password: '',
        password_confirmation: '',
    });
    const submit = (e) => {
        e.preventDefault();
        post(route('tenants.store'), {
            onSuccess: () => {
                // Redirect to the tenant index page on success
                Inertia.visit(route('tenants.index'));
            },
            onError: () => {
                // Optional: handle error responses
                console.log(errors); // Check for any errors
            },
        });
    };
  return (
    <Authenticated user={auth.user}
    header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Create</h2>}
    >
        <Head title="Create" />
    <div className='max-w-7xl mx-auto bg-white my-5 rounded-lg shadow p-4'>
        

<form class="max-w-sm mx-auto" onSubmit={submit}>
  <h1 className='text-2xl font-bold mb-5'>Create New Tenant</h1>
  <div class="mb-5">
    <InputLabel>Name</InputLabel>
    <TextInput name="name" onChange={(e) => setData('name', e.target.value)} />
    <InputError message={errors.name} className="mt-2" />
  </div>
  <div class="mb-5">
    <InputLabel>Email</InputLabel>
    <TextInput type="email" name="email" onChange={(e) => setData('email', e.target.value)} />
    <InputError message={errors.email} className="mt-2" />
  </div>
     <div class="mb-5">
        <InputLabel>Domain Name</InputLabel>
    <TextInput name="domain_name" onChange={(e) => setData('domain_name', e.target.value)} />
    <InputError message={errors.domain_name} className="mt-2" />
     </div>
    <div class="mb-5">
    <InputLabel>Password</InputLabel>
    <TextInput type="password" name="password" onChange={(e) => setData('password', e.target.value)} />
    <InputError message={errors.password} className="mt-2" />
  </div>
    <div class="mb-5">
        <InputLabel>Confirm Password</InputLabel>
    <TextInput type="password" name="password_confirmation" onChange={(e) => setData('password_confirmation', e.target.value)} />
    <InputError message={errors.password_confirmation} className="mt-2" />
  </div>
 
        <PrimaryButton disabled={processing}>{processing ? 'Adding...' : ' Add Tenant'}</PrimaryButton>
</form>

    </div>

    </Authenticated>
  )
}

export default Create