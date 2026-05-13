-- CREATE DATABASE CrmDb;
-- \c CrmDb;

-- 1. Create Enums if needed, or rely on integers for EntityType, TriggerEvent, ActionType.
-- In EF Core, enums map to integers by default. So `smallint` or `integer` will be used.

CREATE TABLE "Accounts" (
    "Id" uuid NOT NULL,
    "Name" character varying(200) NOT NULL,
    "Industry" character varying(150),
    "Website" character varying(255),
    "OwnerId" uuid NULL,
    "CreatedAt" timestamp with time zone NOT NULL,
    "CreatedBy" character varying(100),
    "LastModifiedAt" timestamp with time zone,
    "LastModifiedBy" character varying(100),
    CONSTRAINT "PK_Accounts" PRIMARY KEY ("Id")
);

CREATE TABLE "Contacts" (
    "Id" uuid NOT NULL,
    "FirstName" text NOT NULL,
    "LastName" text NOT NULL,
    "Email" text NOT NULL,
    "PhoneNumber" text,
    "AccountId" uuid NOT NULL,
    "OwnerId" uuid NULL,
    "CreatedAt" timestamp with time zone NOT NULL,
    "CreatedBy" character varying(100),
    "LastModifiedAt" timestamp with time zone,
    "LastModifiedBy" character varying(100),
    CONSTRAINT "PK_Contacts" PRIMARY KEY ("Id"),
    CONSTRAINT "FK_Contacts_Accounts_AccountId" FOREIGN KEY ("AccountId") REFERENCES "Accounts" ("Id") ON DELETE RESTRICT
);

CREATE TABLE "Opportunities" (
    "Id" uuid NOT NULL,
    "Name" character varying(200) NOT NULL,
    "Amount" numeric(18,2) NOT NULL,
    "Stage" character varying(50) NOT NULL,
    "CloseDate" timestamp with time zone,
    "AccountId" uuid NOT NULL,
    "OwnerId" uuid NULL,
    "CreatedAt" timestamp with time zone NOT NULL,
    "CreatedBy" character varying(100),
    "LastModifiedAt" timestamp with time zone,
    "LastModifiedBy" character varying(100),
    CONSTRAINT "PK_Opportunities" PRIMARY KEY ("Id"),
    CONSTRAINT "FK_Opportunities_Accounts_AccountId" FOREIGN KEY ("AccountId") REFERENCES "Accounts" ("Id") ON DELETE RESTRICT
);

CREATE TABLE "Leads" (
    "Id" uuid NOT NULL,
    "FirstName" character varying(100) NOT NULL,
    "LastName" character varying(100) NOT NULL,
    "Company" character varying(200) NOT NULL,
    "Email" character varying(255) NOT NULL,
    "PhoneNumber" character varying(50),
    "Status" character varying(50) NOT NULL,
    "AssignedToId" uuid NULL,
    "CreatedAt" timestamp with time zone NOT NULL,
    "CreatedBy" character varying(100),
    "LastModifiedAt" timestamp with time zone,
    "LastModifiedBy" character varying(100),
    CONSTRAINT "PK_Leads" PRIMARY KEY ("Id")
);

CREATE TABLE "WorkflowRules" (
    "Id" uuid NOT NULL,
    "Name" character varying(255) NOT NULL,
    "Description" character varying(1000),
    "TargetEntity" integer NOT NULL,
    "TriggerOn" integer NOT NULL,
    "IsActive" boolean NOT NULL,
    "ConditionsJson" jsonb,
    "CreatedAt" timestamp with time zone NOT NULL,
    "CreatedBy" character varying(100),
    "LastModifiedAt" timestamp with time zone,
    "LastModifiedBy" character varying(100),
    CONSTRAINT "PK_WorkflowRules" PRIMARY KEY ("Id")
);

CREATE TABLE "WorkflowActions" (
    "Id" uuid NOT NULL,
    "WorkflowRuleId" uuid NOT NULL,
    "Type" integer NOT NULL,
    "ExecutionOrder" integer NOT NULL,
    "ConfigurationJson" jsonb NOT NULL,
    "CreatedAt" timestamp with time zone NOT NULL,
    "CreatedBy" character varying(100),
    "LastModifiedAt" timestamp with time zone,
    "LastModifiedBy" character varying(100),
    CONSTRAINT "PK_WorkflowActions" PRIMARY KEY ("Id"),
    CONSTRAINT "FK_WorkflowActions_WorkflowRules_WorkflowRuleId" FOREIGN KEY ("WorkflowRuleId") REFERENCES "WorkflowRules" ("Id") ON DELETE CASCADE
);

-- CREATE INDEXES for foreign keys automatically expected by EF Core
CREATE INDEX "IX_Contacts_AccountId" ON "Contacts" ("AccountId");
CREATE INDEX "IX_Opportunities_AccountId" ON "Opportunities" ("AccountId");
CREATE INDEX "IX_WorkflowActions_WorkflowRuleId" ON "WorkflowActions" ("WorkflowRuleId");
