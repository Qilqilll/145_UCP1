module.exports = (sequelize, DataTypes) => {
    const hotel = sequelize.define('hotel', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        Tipe_Kamar: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        Kapasitas_Tamu: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        lantai: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        Fasilitas: {    
            type: DataTypes.INTEGER,
            allowNull: true,
            defaultValue: null
        },
        Tanggal_Pesan: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        }
    }, {
        tableName: 'hotel',
        freezeTableName: true,
        timestamps: true,
        underscored: false
    });
    return hotel;
};