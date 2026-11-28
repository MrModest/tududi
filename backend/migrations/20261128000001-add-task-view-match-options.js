'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.sequelize.transaction(async (transaction) => {
            await queryInterface.addColumn(
                'views',
                'match_any',
                {
                    type: Sequelize.BOOLEAN,
                    allowNull: false,
                    defaultValue: false,
                },
                { transaction }
            );
            await queryInterface.addColumn(
                'views',
                'excluded_project_uid',
                { type: Sequelize.STRING, allowNull: true },
                { transaction }
            );
        });
    },

    async down(queryInterface) {
        await queryInterface.sequelize.transaction(async (transaction) => {
            await queryInterface.removeColumn('views', 'excluded_project_uid', {
                transaction,
            });
            await queryInterface.removeColumn('views', 'match_any', {
                transaction,
            });
        });
    },
};
