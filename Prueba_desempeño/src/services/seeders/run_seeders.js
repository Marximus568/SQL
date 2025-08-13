//Upload information


import { user } from "./load_user.js";
import { method_of_pay } from "./load_method_pay.js";
import { status_transaction } from "./load_status.js";
import { type_transaction } from "./load_type_transaction.js";
import { bill } from "./load_bill.js";
import { transaction} from "./load_transaction.js";

(async () => {
    try {
        console.log('🚀 Starting seeders...');

        await user();
        await method_of_pay();
        await status_transaction();
        await type_transaction();
        await bill();
        await transaction();

        console.log('✅ All seeders executed correctly.');
    } catch (error) {
        console.error('❌ Error executing seeders:', error.message);
    } finally {
        process.exit();
    }
})()