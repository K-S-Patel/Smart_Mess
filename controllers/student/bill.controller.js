export const loadBill = (req, res) => {
   //Dummy data
    const dues = {
    total: 42.50,
    rebates: 7.50,
    baseFee: 120.00
};

    res.render("student/bill/bill", { dues });

};