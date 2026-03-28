-- Seed stations
INSERT INTO stations (name, name_lo, latitude, longitude, landmarks, route_order, is_terminus) VALUES
('Dongdok (NUOL)',           'ດົງໂດກ (ມຊ)',           18.0204, 102.6350, 'National University of Laos', 1, true),
('SEA Games Dormitory',     'ຫໍພັກຊີເກມ',            18.0155, 102.6370, 'SEA Games athlete dormitory', 2, false),
('Xangkhou',                'ຊ້າງຄູ',                 18.0110, 102.6385, NULL, 3, false),
('Saphangmeuk',             'ສະພັງໝึก',               18.0065, 102.6398, 'Saphangmeuk market area', 4, false),
('450 Year Road',           'ຖະໜົນ 450 ປີ',          18.0020, 102.6410, '450th Anniversary Road junction', 5, false),
('Agricultural Promotion Bank', 'ທະນາຄານສົ່ງເສີມກະສິກຳ', 17.9975, 102.6418, 'Agricultural Promotion Bank HQ', 6, false),
('Phongsavanh Bank',        'ທະນາຄານພົງສະຫວັນ',       17.9930, 102.6425, 'Phongsavanh Bank branch', 7, false),
('Phakhao',                 'ຜາຂາວ',                  17.9885, 102.6430, NULL, 8, false),
('View Mall',               'ວິວມໍ',                   17.9840, 102.6435, 'View Mall shopping center', 9, false),
('SOS School',              'ໂຮງຮຽນ SOS',             17.9800, 102.6440, 'SOS Children''s Village School', 10, false),
('Kaysone Phomvihane Museum', 'ພິພິທະພັນໄກສອນ ພົมວິຫານ', 17.9760, 102.6445, 'Kaysone Phomvihane Museum', 11, false),
('ICTC Center',             'ສູນ ICTC',                17.9720, 102.6448, 'ICT Center', 12, false),
('Phonphanao',              'ໂພນພະເນົາ',               17.9680, 102.6450, NULL, 13, false),
('Phonkheng',               'ໂພນແຄງ',                 17.9640, 102.6452, NULL, 14, false),
('Public Security Museum',  'ພິພິທະພັນປ້ອງກັນຄວາມສະຫງົບ', 17.9600, 102.6455, 'Public Security Museum', 15, false),
('Phonsa-ath',              'ໂພນສະອາດ',               17.9570, 102.6460, NULL, 16, false),
('Patuxay',                 'ປະຕູໄຊ',                  17.9660, 102.6330, 'Patuxay Victory Monument', 17, false),
('That Foun Temple',        'ວັດທາດຟູນ',               17.9640, 102.6300, 'That Foun Temple', 18, false),
('Talat Sao (Morning Market)', 'ຕະຫຼາດເຊົ້າ',          17.9630, 102.6270, 'Talat Sao Morning Market, central bus station', 19, true);

-- Seed schedules (both directions have same time structure)
INSERT INTO schedules (direction, period, start_time, end_time, frequency_min) VALUES
('northbound', 'peak',     '06:00', '09:00', 6),
('northbound', 'off_peak', '09:00', '16:00', 10),
('northbound', 'peak',     '16:00', '18:00', 7),
('northbound', 'off_peak', '18:00', '22:00', 15),
('southbound', 'peak',     '06:00', '09:00', 6),
('southbound', 'off_peak', '09:00', '16:00', 10),
('southbound', 'peak',     '16:00', '18:00', 7),
('southbound', 'off_peak', '18:00', '22:00', 15);

-- Seed system info
INSERT INTO system_info (key, value) VALUES
('operating_hours', '{"start": "06:00", "end": "22:00", "daily": true}'::jsonb),
('fleet', '{"total_buses": 55, "seats_per_bus": 40, "type": "electric"}'::jsonb),
('bus_specs', '{"length_m": 12, "doors": 4, "features": ["CCTV", "Wi-Fi", "Air conditioning", "Disability-accessible seating"], "guidance": "Underground sensors (similar to LRT)", "manufacturer": "Chery Wanda (China)"}'::jsonb),
('free_trial', '{"start_date": "2026-03-10", "end_date": "2026-05-09", "fare_start_date": "2026-05-10"}'::jsonb),
('lane_rules', '{"exclusive_start": "06:00", "exclusive_end": "22:00", "open_start": "22:01", "open_end": "05:59", "exceptions": ["Ambulances", "Fire engines", "Government motorcades"]}'::jsonb),
('project_background', '{"name": "Vientiane Sustainable Urban Transport Project (VSUTP)", "funders": ["Asian Development Bank (ADB)", "European Investment Bank (EIB)", "Global Environment Facility (GEF)", "OPEC Fund for International Development"], "total_investment_usd": 99700000, "future_upgrade": "Full LRT network"}'::jsonb),
('phase2', '{"target": "End of 2026", "extensions": [{"destination": "Wattay International Airport", "road": "Souphanouvong Road"}, {"destination": "Laos-China Railway Station", "road": "Kaysone Phomvihane Road / 450th Anniversary Road"}]}'::jsonb),
('major_roads', '{"roads": ["Souphanouvong Road", "Setthathirat Road", "Namphou Fountain area", "Mahosot Road", "Samsenthai Road", "Nongbone Road", "Lanexang Avenue", "Kaysone Phomvihane Road", "Dongdok-Kampheng Mueang Road"]}'::jsonb),
('route_info', '{"length_km": 13.9, "total_stations": 19, "northern_terminus": "Dongdok (NUOL)", "southern_terminus": "Talat Sao (Morning Market)"}'::jsonb);

-- Seed feeder routes
INSERT INTO feeder_routes (name, frequency_min, connects_to_station_id, launched_date, route_order) VALUES
('Sikeut - Sikhai - Talat Sao',                                    30, (SELECT id FROM stations WHERE route_order = 19), '2026-03-23', 1),
('Thangon - Saphangmeuk BRT Station',                              30, (SELECT id FROM stations WHERE route_order = 4),  '2026-03-23', 2),
('Nonghai Roundabout - ITEC - Phonkheng BRT Station',              60, (SELECT id FROM stations WHERE route_order = 14), '2026-03-23', 3),
('Laos-China Railway Station - Saphangmeuk BRT Station',           30, (SELECT id FROM stations WHERE route_order = 4),  '2026-03-25', 4),
('T-intersection Lao Brewery - Dongkhangxang - That Luang - Patuxay - Talat Sao', 30, (SELECT id FROM stations WHERE route_order = 19), '2026-03-25', 5);
