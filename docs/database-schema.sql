-- Database Design (Step 2) - PostgreSQL core schema (abridged enterprise baseline)

create table tenants (
  id uuid primary key,
  name text not null,
  slug text unique not null,
  created_at timestamptz default now()
);

create table campuses (
  id uuid primary key,
  tenant_id uuid not null references tenants(id),
  name text not null,
  timezone text not null default 'Africa/Lagos'
);

create table roles (
  id uuid primary key,
  tenant_id uuid not null references tenants(id),
  code text not null,
  name text not null,
  unique(tenant_id, code)
);

create table users (
  id uuid primary key,
  tenant_id uuid not null references tenants(id),
  campus_id uuid references campuses(id),
  email text not null,
  phone text,
  password_hash text not null,
  is_active boolean default true,
  locale text default 'ar',
  created_at timestamptz default now(),
  unique(tenant_id, email)
);

create table user_roles (
  user_id uuid references users(id),
  role_id uuid references roles(id),
  primary key(user_id, role_id)
);

create table students (
  id uuid primary key,
  tenant_id uuid not null references tenants(id),
  student_no text not null,
  full_name text not null,
  arabic_name text,
  gender text,
  dob date,
  nationality text,
  blood_group text,
  medical_info text,
  created_at timestamptz default now(),
  unique(tenant_id, student_no)
);

create table admissions (
  id uuid primary key,
  tenant_id uuid not null references tenants(id),
  application_no text not null,
  session_year text not null,
  program_id uuid,
  status text not null default 'pending',
  submitted_at timestamptz default now(),
  decided_at timestamptz,
  unique(tenant_id, application_no)
);

create table invoices (
  id uuid primary key,
  tenant_id uuid not null references tenants(id),
  student_id uuid references students(id),
  amount numeric(12,2) not null,
  status text not null default 'unpaid',
  due_date date
);

create table payments (
  id uuid primary key,
  tenant_id uuid not null references tenants(id),
  invoice_id uuid references invoices(id),
  gateway text not null,
  amount numeric(12,2) not null,
  paid_at timestamptz
);
