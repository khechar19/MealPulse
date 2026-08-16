import { PickupSlot, FulfillmentType, SlotStatus } from '@/types/mealpulse';

export interface CapacityCheckRequest {
  canteenId: string;
  slotId: string;
  items: Array<{ fulfillmentType: FulfillmentType; quantity: number }>;
}

export interface CapacityCheckResult {
  allowed: boolean;
  reason?: string;
  remainingCapacity: number;
  updatedStatus: SlotStatus;
}

/**
 * Calculates preparation weight for capacity engine
 * READY_TO_SERVE = 0.5 units
 * QUICK = 1.0 unit
 * MEDIUM = 1.5 units
 * BATCH = 2.0 units
 */
export function calculateOrderPrepWeight(items: Array<{ fulfillmentType: FulfillmentType; quantity: number }>): number {
  return items.reduce((sum, item) => {
    let weight = 1.0;
    switch (item.fulfillmentType) {
      case 'READY_TO_SERVE':
        weight = 0.5;
        break;
      case 'QUICK':
        weight = 1.0;
        break;
      case 'MEDIUM':
        weight = 1.5;
        break;
      case 'BATCH':
        weight = 2.0;
        break;
    }
    return sum + (weight * item.quantity);
  }, 0);
}

export function validateSlotCapacity(slot: PickupSlot, requestedUnits: number): CapacityCheckResult {
  const projectedCount = slot.currentReserved + requestedUnits;
  const remaining = Math.max(0, slot.maxCapacity - projectedCount);

  if (slot.status === 'CLOSED' || slot.currentReserved >= slot.maxCapacity) {
    return {
      allowed: false,
      reason: 'This pickup slot is fully booked. Please select another slot.',
      remainingCapacity: 0,
      updatedStatus: 'CLOSED',
    };
  }

  if (projectedCount > slot.maxCapacity) {
    return {
      allowed: false,
      reason: `Slot capacity exceeded. Only ${slot.maxCapacity - slot.currentReserved} portion slot(s) remain.`,
      remainingCapacity: Math.max(0, slot.maxCapacity - slot.currentReserved),
      updatedStatus: slot.maxCapacity - slot.currentReserved <= 5 ? 'ALMOST_FULL' : 'OPEN',
    };
  }

  let updatedStatus: SlotStatus = 'OPEN';
  if (projectedCount >= slot.maxCapacity) {
    updatedStatus = 'CLOSED';
  } else if (projectedCount >= slot.maxCapacity * 0.85) {
    updatedStatus = 'ALMOST_FULL';
  }

  return {
    allowed: true,
    remainingCapacity: remaining,
    updatedStatus,
  };
}
