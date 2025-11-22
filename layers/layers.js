var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_BatasDesa_1 = new ol.format.GeoJSON();
var features_BatasDesa_1 = format_BatasDesa_1.readFeatures(json_BatasDesa_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasDesa_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasDesa_1.addFeatures(features_BatasDesa_1);
var lyr_BatasDesa_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasDesa_1, 
                style: style_BatasDesa_1,
                popuplayertitle: 'BatasDesa',
                interactive: true,
                title: '<img src="styles/legend/BatasDesa_1.png" /> BatasDesa'
            });
var format_500_Regulasi_Iklan_Kabupaten_2 = new ol.format.GeoJSON();
var features_500_Regulasi_Iklan_Kabupaten_2 = format_500_Regulasi_Iklan_Kabupaten_2.readFeatures(json_500_Regulasi_Iklan_Kabupaten_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_500_Regulasi_Iklan_Kabupaten_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_500_Regulasi_Iklan_Kabupaten_2.addFeatures(features_500_Regulasi_Iklan_Kabupaten_2);
var lyr_500_Regulasi_Iklan_Kabupaten_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_500_Regulasi_Iklan_Kabupaten_2, 
                style: style_500_Regulasi_Iklan_Kabupaten_2,
                popuplayertitle: '500_Regulasi_Iklan_Kabupaten',
                interactive: true,
                title: '<img src="styles/legend/500_Regulasi_Iklan_Kabupaten_2.png" /> 500_Regulasi_Iklan_Kabupaten'
            });
var format_500_Regulasi_Iklan_SMA_3 = new ol.format.GeoJSON();
var features_500_Regulasi_Iklan_SMA_3 = format_500_Regulasi_Iklan_SMA_3.readFeatures(json_500_Regulasi_Iklan_SMA_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_500_Regulasi_Iklan_SMA_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_500_Regulasi_Iklan_SMA_3.addFeatures(features_500_Regulasi_Iklan_SMA_3);
var lyr_500_Regulasi_Iklan_SMA_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_500_Regulasi_Iklan_SMA_3, 
                style: style_500_Regulasi_Iklan_SMA_3,
                popuplayertitle: '500_Regulasi_Iklan_SMA',
                interactive: true,
                title: '<img src="styles/legend/500_Regulasi_Iklan_SMA_3.png" /> 500_Regulasi_Iklan_SMA'
            });
var format_200_Regulasi_Penjualan_Kabupaten_4 = new ol.format.GeoJSON();
var features_200_Regulasi_Penjualan_Kabupaten_4 = format_200_Regulasi_Penjualan_Kabupaten_4.readFeatures(json_200_Regulasi_Penjualan_Kabupaten_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_200_Regulasi_Penjualan_Kabupaten_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_200_Regulasi_Penjualan_Kabupaten_4.addFeatures(features_200_Regulasi_Penjualan_Kabupaten_4);
var lyr_200_Regulasi_Penjualan_Kabupaten_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_200_Regulasi_Penjualan_Kabupaten_4, 
                style: style_200_Regulasi_Penjualan_Kabupaten_4,
                popuplayertitle: '200_Regulasi_Penjualan_Kabupaten',
                interactive: true,
                title: '<img src="styles/legend/200_Regulasi_Penjualan_Kabupaten_4.png" /> 200_Regulasi_Penjualan_Kabupaten'
            });
var format_200_Regulasi_Penjualan_SMA_5 = new ol.format.GeoJSON();
var features_200_Regulasi_Penjualan_SMA_5 = format_200_Regulasi_Penjualan_SMA_5.readFeatures(json_200_Regulasi_Penjualan_SMA_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_200_Regulasi_Penjualan_SMA_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_200_Regulasi_Penjualan_SMA_5.addFeatures(features_200_Regulasi_Penjualan_SMA_5);
var lyr_200_Regulasi_Penjualan_SMA_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_200_Regulasi_Penjualan_SMA_5, 
                style: style_200_Regulasi_Penjualan_SMA_5,
                popuplayertitle: '200_Regulasi_Penjualan_SMA',
                interactive: true,
                title: '<img src="styles/legend/200_Regulasi_Penjualan_SMA_5.png" /> 200_Regulasi_Penjualan_SMA'
            });
var format_Sekolah_Kabupaten_Gunungkidul_6 = new ol.format.GeoJSON();
var features_Sekolah_Kabupaten_Gunungkidul_6 = format_Sekolah_Kabupaten_Gunungkidul_6.readFeatures(json_Sekolah_Kabupaten_Gunungkidul_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sekolah_Kabupaten_Gunungkidul_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sekolah_Kabupaten_Gunungkidul_6.addFeatures(features_Sekolah_Kabupaten_Gunungkidul_6);
var lyr_Sekolah_Kabupaten_Gunungkidul_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sekolah_Kabupaten_Gunungkidul_6, 
                style: style_Sekolah_Kabupaten_Gunungkidul_6,
                popuplayertitle: 'Sekolah_Kabupaten_Gunungkidul',
                interactive: true,
                title: '<img src="styles/legend/Sekolah_Kabupaten_Gunungkidul_6.png" /> Sekolah_Kabupaten_Gunungkidul'
            });
var format_Sekolah_Provinsi_Gunungkidul_7 = new ol.format.GeoJSON();
var features_Sekolah_Provinsi_Gunungkidul_7 = format_Sekolah_Provinsi_Gunungkidul_7.readFeatures(json_Sekolah_Provinsi_Gunungkidul_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sekolah_Provinsi_Gunungkidul_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sekolah_Provinsi_Gunungkidul_7.addFeatures(features_Sekolah_Provinsi_Gunungkidul_7);
var lyr_Sekolah_Provinsi_Gunungkidul_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sekolah_Provinsi_Gunungkidul_7, 
                style: style_Sekolah_Provinsi_Gunungkidul_7,
                popuplayertitle: 'Sekolah_Provinsi_Gunungkidul',
                interactive: true,
                title: '<img src="styles/legend/Sekolah_Provinsi_Gunungkidul_7.png" /> Sekolah_Provinsi_Gunungkidul'
            });
var group_Sekolah_Gunungkidul_Lengkap = new ol.layer.Group({
                                layers: [lyr_500_Regulasi_Iklan_Kabupaten_2,lyr_500_Regulasi_Iklan_SMA_3,lyr_200_Regulasi_Penjualan_Kabupaten_4,lyr_200_Regulasi_Penjualan_SMA_5,lyr_Sekolah_Kabupaten_Gunungkidul_6,lyr_Sekolah_Provinsi_Gunungkidul_7,],
                                fold: 'open',
                                title: 'Sekolah_Gunungkidul_Lengkap'});

lyr_OpenStreetMap_0.setVisible(true);lyr_BatasDesa_1.setVisible(true);lyr_500_Regulasi_Iklan_Kabupaten_2.setVisible(true);lyr_500_Regulasi_Iklan_SMA_3.setVisible(true);lyr_200_Regulasi_Penjualan_Kabupaten_4.setVisible(true);lyr_200_Regulasi_Penjualan_SMA_5.setVisible(true);lyr_Sekolah_Kabupaten_Gunungkidul_6.setVisible(true);lyr_Sekolah_Provinsi_Gunungkidul_7.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_BatasDesa_1,group_Sekolah_Gunungkidul_Lengkap];
lyr_BatasDesa_1.set('fieldAliases', {'fid_admin_': 'fid_admin_', 'kabupaten': 'kabupaten', 'kecamata_1': 'kecamata_1', 'desa': 'desa', 'sumber': 'sumber', 'luas': 'luas', 'namobj': 'namobj', 'fcode': 'fcode', 'remark': 'remark', 'metadata': 'metadata', 'srs_id': 'srs_id', 'kdbbps': 'kdbbps', 'kdcbps': 'kdcbps', 'kdcpum': 'kdcpum', 'kdebps': 'kdebps', 'kdepum': 'kdepum', 'kdpbps': 'kdpbps', 'kdpkab': 'kdpkab', 'kdppum': 'kdppum', 'luaswh': 'luaswh', 'tipadm': 'tipadm', 'wadmkc': 'wadmkc', 'wadmkd': 'wadmkd', 'wadmkk': 'wadmkk', 'waddpr': 'waddpr', 'wiadkc': 'wiadkc', 'wiadkk': 'wiadkk', 'wiadpr': 'wiadpr', 'wiadkd': 'wiadkd', 'shape_leng': 'shape_leng', 'shape_area': 'shape_area', 'kd_kec': 'kd_kec', 'kd_desa': 'kd_desa', });
lyr_500_Regulasi_Iklan_Kabupaten_2.set('fieldAliases', {'fid': 'fid', 'namobj': 'namobj', 'fcode': 'fcode', 'remark': 'remark', 'metadata': 'metadata', 'srs_id': 'srs_id', 'kodebp': 'kodebp', 'stspml': 'stspml', 'jjgpdf': 'jjgpdf', 'jlpddk': 'jlpddk', 'jnspdk': 'jnspdk', 'fgdpdk': 'fgdpdk', });
lyr_500_Regulasi_Iklan_SMA_3.set('fieldAliases', {'nama_sekol': 'nama_sekol', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_200_Regulasi_Penjualan_Kabupaten_4.set('fieldAliases', {'fid': 'fid', 'namobj': 'namobj', 'fcode': 'fcode', 'remark': 'remark', 'metadata': 'metadata', 'srs_id': 'srs_id', 'kodebp': 'kodebp', 'stspml': 'stspml', 'jjgpdf': 'jjgpdf', 'jlpddk': 'jlpddk', 'jnspdk': 'jnspdk', 'fgdpdk': 'fgdpdk', });
lyr_200_Regulasi_Penjualan_SMA_5.set('fieldAliases', {'nama_sekol': 'nama_sekol', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_Sekolah_Kabupaten_Gunungkidul_6.set('fieldAliases', {'fid': 'fid', 'namobj': 'namobj', 'fcode': 'fcode', 'remark': 'remark', 'metadata': 'metadata', 'srs_id': 'srs_id', 'kodebp': 'kodebp', 'stspml': 'stspml', 'jjgpdf': 'jjgpdf', 'jlpddk': 'jlpddk', 'jnspdk': 'jnspdk', 'fgdpdk': 'fgdpdk', });
lyr_Sekolah_Provinsi_Gunungkidul_7.set('fieldAliases', {'nama_sekol': 'nama_sekol', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_BatasDesa_1.set('fieldImages', {'fid_admin_': '', 'kabupaten': '', 'kecamata_1': '', 'desa': '', 'sumber': '', 'luas': '', 'namobj': '', 'fcode': '', 'remark': '', 'metadata': '', 'srs_id': '', 'kdbbps': '', 'kdcbps': '', 'kdcpum': '', 'kdebps': '', 'kdepum': '', 'kdpbps': '', 'kdpkab': '', 'kdppum': '', 'luaswh': '', 'tipadm': '', 'wadmkc': '', 'wadmkd': '', 'wadmkk': '', 'waddpr': '', 'wiadkc': '', 'wiadkk': '', 'wiadpr': '', 'wiadkd': '', 'shape_leng': '', 'shape_area': '', 'kd_kec': '', 'kd_desa': '', });
lyr_500_Regulasi_Iklan_Kabupaten_2.set('fieldImages', {'fid': 'TextEdit', 'namobj': 'TextEdit', 'fcode': 'TextEdit', 'remark': 'TextEdit', 'metadata': 'TextEdit', 'srs_id': 'TextEdit', 'kodebp': 'TextEdit', 'stspml': 'TextEdit', 'jjgpdf': 'TextEdit', 'jlpddk': 'TextEdit', 'jnspdk': 'TextEdit', 'fgdpdk': 'TextEdit', });
lyr_500_Regulasi_Iklan_SMA_3.set('fieldImages', {'nama_sekol': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', });
lyr_200_Regulasi_Penjualan_Kabupaten_4.set('fieldImages', {'fid': 'TextEdit', 'namobj': 'TextEdit', 'fcode': 'TextEdit', 'remark': 'TextEdit', 'metadata': 'TextEdit', 'srs_id': 'TextEdit', 'kodebp': 'TextEdit', 'stspml': 'TextEdit', 'jjgpdf': 'TextEdit', 'jlpddk': 'TextEdit', 'jnspdk': 'TextEdit', 'fgdpdk': 'TextEdit', });
lyr_200_Regulasi_Penjualan_SMA_5.set('fieldImages', {'nama_sekol': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', });
lyr_Sekolah_Kabupaten_Gunungkidul_6.set('fieldImages', {'fid': 'TextEdit', 'namobj': 'TextEdit', 'fcode': 'TextEdit', 'remark': 'TextEdit', 'metadata': 'TextEdit', 'srs_id': 'TextEdit', 'kodebp': 'TextEdit', 'stspml': 'TextEdit', 'jjgpdf': 'TextEdit', 'jlpddk': 'TextEdit', 'jnspdk': 'TextEdit', 'fgdpdk': 'TextEdit', });
lyr_Sekolah_Provinsi_Gunungkidul_7.set('fieldImages', {'nama_sekol': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', });
lyr_BatasDesa_1.set('fieldLabels', {'fid_admin_': 'no label', 'kabupaten': 'no label', 'kecamata_1': 'no label', 'desa': 'no label', 'sumber': 'no label', 'luas': 'no label', 'namobj': 'no label', 'fcode': 'no label', 'remark': 'no label', 'metadata': 'no label', 'srs_id': 'no label', 'kdbbps': 'no label', 'kdcbps': 'no label', 'kdcpum': 'no label', 'kdebps': 'no label', 'kdepum': 'no label', 'kdpbps': 'no label', 'kdpkab': 'no label', 'kdppum': 'no label', 'luaswh': 'no label', 'tipadm': 'no label', 'wadmkc': 'no label', 'wadmkd': 'no label', 'wadmkk': 'no label', 'waddpr': 'no label', 'wiadkc': 'no label', 'wiadkk': 'no label', 'wiadpr': 'no label', 'wiadkd': 'no label', 'shape_leng': 'no label', 'shape_area': 'no label', 'kd_kec': 'no label', 'kd_desa': 'no label', });
lyr_500_Regulasi_Iklan_Kabupaten_2.set('fieldLabels', {'fid': 'no label', 'namobj': 'no label', 'fcode': 'no label', 'remark': 'no label', 'metadata': 'no label', 'srs_id': 'no label', 'kodebp': 'no label', 'stspml': 'no label', 'jjgpdf': 'no label', 'jlpddk': 'no label', 'jnspdk': 'no label', 'fgdpdk': 'no label', });
lyr_500_Regulasi_Iklan_SMA_3.set('fieldLabels', {'nama_sekol': 'no label', 'latitude': 'no label', 'longitude': 'no label', });
lyr_200_Regulasi_Penjualan_Kabupaten_4.set('fieldLabels', {'fid': 'no label', 'namobj': 'no label', 'fcode': 'no label', 'remark': 'no label', 'metadata': 'no label', 'srs_id': 'no label', 'kodebp': 'no label', 'stspml': 'no label', 'jjgpdf': 'no label', 'jlpddk': 'no label', 'jnspdk': 'no label', 'fgdpdk': 'no label', });
lyr_200_Regulasi_Penjualan_SMA_5.set('fieldLabels', {'nama_sekol': 'no label', 'latitude': 'no label', 'longitude': 'no label', });
lyr_Sekolah_Kabupaten_Gunungkidul_6.set('fieldLabels', {'fid': 'no label', 'namobj': 'header label - always visible', 'fcode': 'no label', 'remark': 'no label', 'metadata': 'no label', 'srs_id': 'no label', 'kodebp': 'no label', 'stspml': 'no label', 'jjgpdf': 'no label', 'jlpddk': 'no label', 'jnspdk': 'no label', 'fgdpdk': 'no label', });
lyr_Sekolah_Provinsi_Gunungkidul_7.set('fieldLabels', {'nama_sekol': 'header label - visible with data', 'latitude': 'no label', 'longitude': 'no label', });
lyr_Sekolah_Provinsi_Gunungkidul_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});