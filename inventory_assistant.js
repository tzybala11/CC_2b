// Coding Challenge 02b

// Create & Initialize Variables
let itemName = "TS-770-B-S";
let unitCost = 2202.00;
let currentStock = 12;
let reorderLevel = 20;
let targetStock = 50;
let weeklyDemand = 8;
let supplierLeadTimeWeeks = 2;

// Calculate Inventory Metrics
let weeksOfCover = weeklyDemand>0 ? currentStock/weeklyDemand:Infinity;
let stockDeficit = Math.max(0, targetStock-currentStock);
let reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks) ? Math.ceil(stockDeficit) : 0;
let estimatedReorderCost = reorderQuantity*unitCost;
let reorderNow = currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks;

// Print to Console
console.log(`
    ===============
    ITEM NAME: ${itemName}
    WEEKS OF COVER: ${weeksOfCover.toFixed(2)}
    REORDER NOW?: ${reorderNow}
    RECOMMENDED REORDER QUANTITY: ${reorderQuantity}
    ESTIMATED REORDER COST: $${estimatedReorderCost.toFixed(2)}
    ===============
    `);