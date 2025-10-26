<?php

namespace App\Http\Controllers;

use App\Models\Tenant;
use Illuminate\Http\Request;
use Illuminate\Validation\Rules;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Stancl\Tenancy\Database\Models\Domain;



class TenantController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $tenants = Tenant::with('domains')->latest()->get();
        return Inertia::render('Adminpages/Tenant/Index',[
            'tenants' => $tenants
        ]);
    
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Adminpages/Tenant/Create');
        
    }

    /**
     * Store a newly created resource in storage.
     */
   public function store(Request $request)
{
    // ✅ Laravel validation
    $validate = $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email|max:255|unique:tenants,email',
        'domain_name' => 'required|string|max:255',
        'password' => ['required', 'string', 'min:8', 'confirmed', Rules\Password::defaults()],
    ]);

    // ✅ Manual domain check BEFORE attaching
    $fullDomain = $validate['domain_name'] . '.' . config('app.domain');

    if (Domain::where('domain', $fullDomain)->exists()) {
        throw ValidationException::withMessages([
            'domain_name' => 'This domain is already taken.',
        ]);
    }

    // ✅ Create tenant safely
    $tenant = Tenant::create([
        'name' => $validate['name'],
        'email' => $validate['email'],
        'password' => Hash::make($validate['password']),
    ]);

    // ✅ Attach domain (now it's guaranteed to be unique)
    $tenant->domains()->create([
        'domain' => $fullDomain,
    ]);

    return redirect()->route('tenants.index');
}

    /**
     * Display the specified resource.
     */
    public function show(Tenant $tenant)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Tenant $tenant)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Tenant $tenant)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Tenant $tenant)
    {
        //
    }
}
