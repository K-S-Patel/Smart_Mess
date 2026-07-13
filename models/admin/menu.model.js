import db from '../../config/db.js'; // Adjust paths based on your db configurations

// Fetch the entire weekly menu matrix sorted logically by day
export const getWeeklyMenu = async () => {
    const [rows] = await db.execute(`
        SELECT menu_id, day, meal, items, meal_amount, 
               TIME_FORMAT(start_time, '%H:%i') as start_time, 
               TIME_FORMAT(end_time, '%H:%i') as end_time 
        FROM menus
        ORDER BY FIELD(day, 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'),
                 FIELD(meal, 'Breakfast', 'Lunch', 'Dinner')
    `);
    return rows;
};

// Update a specific meal row by ID
export const updateMealItem = async (menu_id, items, meal_amount, start_time, end_time) => {
    const [result] = await db.execute(`
        UPDATE menus 
        SET items = ?, meal_amount = ?, start_time = ?, end_time = ?
        WHERE menu_id = ?
    `, [items, meal_amount, start_time, end_time, menu_id]);
    return result.affectedRows > 0;
};