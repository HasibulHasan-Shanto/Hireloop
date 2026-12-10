import React, { useState } from 'react';

const Sort = () => {
    return (
        <div>
            <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="rounded-lg border border-[#29292d] bg-[#141416] px-3 py-2 text-xs text-gray-300 outline-none focus:border-indigo-500/50">
                <option value='High to Low'>Salary: High to Low</option>
                <option value='Low to High'>Salary: Low to High</option>
            </select>
        </div>
    );
};

export default Sort;