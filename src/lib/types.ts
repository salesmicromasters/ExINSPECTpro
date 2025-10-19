
export interface Asset {
  id: string;
  name: string;
  type: string;
  status: 'active' | 'inactive' | 'maintenance';
  location: {
    country: string;
    city: string;
    facility: string;
    building: string;
    floor: string;
    room?: string;
  };
  mapPosition?: {
    x: number;
    y: number;
  }
}

export interface Inspection {
  id: string;
  assetCode: string;
  performedBy: string;
  completedAt: string;
  status: 'submitted' | 'approved' | 'rejected';
}

export interface Alert {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  assetCode: string;
  status: 'open' | 'in-progress' | 'closed';
}

export interface ChecklistItem {
  id: string;
  label: string;
  type: 'boolean' | 'numeric' | 'text';
}
