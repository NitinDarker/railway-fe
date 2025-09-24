export interface Vendor {
  vendor_name: string;
  vendor_contact: string;
}

export interface Inspection {
  id: string;
  inspection_date: string;
  result: "Pass" | "Fail" | "Requires Attention";
  remarks: string;
  inspector_name: string;
}

export interface Fitting extends Vendor {
  id: string;
  qr_code_hash: string;
  lot_number: string;
  manufacturing_date: string;
  warranty_expiry_date: string;
}
