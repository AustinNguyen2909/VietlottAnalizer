CREATE TABLE vietlott_results_45 (
    id SERIAL PRIMARY KEY,
    draw_date DATE NOT NULL,
    number1 SMALLINT NOT NULL, 
    number2 SMALLINT NOT NULL, 
    number3 SMALLINT NOT NULL, 
    number4 SMALLINT NOT NULL, 
    number5 SMALLINT NOT NULL, 
    number6 SMALLINT NOT NULL, 
    draw_numb INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE vietlott_results_55 (
    id SERIAL PRIMARY KEY,
    draw_date DATE NOT NULL,
    number1 SMALLINT NOT NULL, 
    number2 SMALLINT NOT NULL, 
    number3 SMALLINT NOT NULL, 
    number4 SMALLINT NOT NULL, 
    number5 SMALLINT NOT NULL, 
    number6 SMALLINT NOT NULL, 
    numberextra SMALLINT NOT NULL, 
    draw_numb INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE vietlott_results_35 (
    id SERIAL PRIMARY KEY,
    draw_date DATE NOT NULL,
    number1 SMALLINT NOT NULL, 
    number2 SMALLINT NOT NULL, 
    number3 SMALLINT NOT NULL, 
    number4 SMALLINT NOT NULL, 
    number5 SMALLINT NOT NULL, 
    numberextra SMALLINT NOT NULL, 
    draw_numb INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX IF NOT EXISTS vietlott_results_45_draw_numb_key ON vietlott_results_45 (draw_numb);
CREATE UNIQUE INDEX IF NOT EXISTS vietlott_results_55_draw_numb_key ON vietlott_results_55 (draw_numb);
CREATE UNIQUE INDEX IF NOT EXISTS vietlott_results_35_draw_numb_key ON vietlott_results_35 (draw_numb);
