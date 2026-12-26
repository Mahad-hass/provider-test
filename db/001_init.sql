CREATE TABLE Patient (
  -- patient ID
  PatientID int PRIMARY KEY,
  first_name varchar(255) NOT NULL,
  last_name varchar(255) NOT NULL,
  date_of_birth date NOT NULL,
  email varchar(255),
  mobile varchar(20),
  address varchar(255),
  plan_begin_date date,
  plan_end_date date,
  eligibility boolean,
  aggregator_status boolean
);