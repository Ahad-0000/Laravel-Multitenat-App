
import React from 'react'
import Authenticated from '@/Layouts/AuthenticatedLayout'
import { Head } from '@inertiajs/react'
import { Link } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import { usePage } from '@inertiajs/react';


const Index = ({auth,tenants}) => {
  return (
    <Authenticated user={auth.user}
    header={
        <h2 className="font-semibold text-xl text-gray-800 leading-tight">Tenant</h2>
    }
    >
        <Head title="Tenant" />
            <div className='max-w-7xl mx-auto bg-white my-5 rounded-lg shadow p-4'>
                 <Link href={route('tenants.create')}>
                  <PrimaryButton className='mb-5'>Tenant Create</PrimaryButton>
                 </Link>

<div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
                <th scope="col" class="px-6 py-3">
                    #
                </th>
                <th scope="col" class="px-6 py-3">
                    Name
                </th>
                <th scope="col" class="px-6 py-3">
                    Email
                </th>
                <th scope="col" class="px-6 py-3">
                    Domain Name
                </th>
                <th scope="col" class="px-6 py-3">
                    password
                </th>
                <th scope="col" class="px-6 py-3">
                    Created At
                </th>
                <th scope="col" class="px-6 py-3">
                    Action
                </th>
            </tr>
        </thead>
        <tbody>
            {tenants.map((tenant, index) => (
            <tr key={tenant.id} class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                    {index + 1}               
                     </th>
                <td class="px-6 py-4">
                    {tenant.name}
                </td>
                <td class="px-6 py-4">
                    {tenant.email}
                </td>
             <td class="px-6 py-4">
  {tenant.domains && tenant.domains.length > 0 && tenant.domains[0].domain}
</td>
                <td class="px-6 py-4">
                    {tenant.password}
                </td>
                <td class="px-6 py-4">
                    {tenant.created_at}
                </td>
                <td class="px-6 py-4">
                    <a href="#" class="font-medium text-blue-600 dark:text-blue-500 hover:underline">Edit</a>
                </td>
            </tr>
            ))}
        </tbody>
    </table>
</div>
  
             

               
               
               
             </div>


    </Authenticated>
  )
}

export default Index