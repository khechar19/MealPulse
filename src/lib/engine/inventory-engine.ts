import { InventoryItem, Recipe } from '@/types/mealpulse';

export function evaluateInventoryHealth(item: InventoryItem): 'OPTIMAL' | 'LOW' | 'CRITICAL' {
  if (item.currentQuantity <= item.minThreshold * 0.3) {
    return 'CRITICAL';
  }
  if (item.currentQuantity <= item.minThreshold) {
    return 'LOW';
  }
  return 'OPTIMAL';
}

export function deductRecipeIngredients(
  inventory: InventoryItem[],
  recipe: Recipe,
  portionCount: number
): { updatedInventory: InventoryItem[]; deductLog: string[] } {
  const deductLog: string[] = [];
  const updated = inventory.map(item => {
    const ingredientReq = recipe.ingredients.find(ing => ing.inventoryItemId === item.id);
    if (!ingredientReq) return item;

    const totalNeeded = ingredientReq.quantityRequired * portionCount;
    const newQty = Math.max(0, item.currentQuantity - totalNeeded);
    
    deductLog.push(`Deducted ${totalNeeded}${item.unit} of ${item.name}. Remaining: ${newQty}${item.unit}`);

    return {
      ...item,
      currentQuantity: newQty,
      status: evaluateInventoryHealth({ ...item, currentQuantity: newQty }),
    };
  });

  return { updatedInventory: updated, deductLog };
}
