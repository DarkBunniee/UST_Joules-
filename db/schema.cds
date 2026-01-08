namespace ust.employee;

using {
    cuid,
    managed
} from '@sap/cds/common';

// Department entity: simple master data
entity Department {
        // Use UUID key; we assign values in service layer before CREATE for compatibility across DBs
    key ID         : UUID;
        name       : String(100);
        costCenter : String(50);
        location   : String(100);
}

// Clean separation: Employee model is defined in db layer and includes `managed` to add
// standard auditing fields (createdAt, createdBy, modifiedAt, modifiedBy) automatically.
entity Employee : managed {
        // Use UUID key; assign in service handler to avoid calculated elements issues
    key ID             : UUID;
        employeeId     : String(50) @assert.unique; // business unique employee identifier
        firstName      : String(100);
        lastName       : String(100);
        email          : String(254);
        department     : Association to Department; // association to department
        designation    : String(100);
        location       : String(100);
        manager        : String(100);
        // Enumerated values: FullTime / Contract — enforce at service-level or via enum type if desired
        employmentType : String(20);
        joiningDate    : Date;
        status         : String(20) @default: 'Active';
}

// NOTE: Using `managed` gives us createdAt, createdBy, modifiedAt, modifiedBy which
// are commonly expected in enterprise applications and supported by CAP.
