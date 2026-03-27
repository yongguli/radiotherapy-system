-- Supabase数据库表结构
-- 在Supabase的SQL Editor中执行以下SQL

-- 患者表
CREATE TABLE patients (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    gender VARCHAR(10) NOT NULL,
    age INTEGER NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    diagnosis TEXT,
    radiotherapy_site VARCHAR(200),
    registration_date DATE NOT NULL,
    status VARCHAR(50) DEFAULT '待治疗',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- 治疗计划表
CREATE TABLE plans (
    id VARCHAR(50) PRIMARY KEY,
    patient_id VARCHAR(50) NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    target_area TEXT NOT NULL,
    total_dose DECIMAL(10, 2) NOT NULL,
    fraction_dose DECIMAL(10, 2) NOT NULL,
    total_fractions INTEGER NOT NULL,
    status VARCHAR(50) DEFAULT '待审批',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
);

-- 排程表
CREATE TABLE schedules (
    id VARCHAR(50) PRIMARY KEY,
    patient_id VARCHAR(50) NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    plan_id VARCHAR(50) REFERENCES plans(id) ON DELETE CASCADE,
    start_date DATE NOT NULL,
    total_fractions INTEGER NOT NULL,
    completed_fractions INTEGER DEFAULT 0,
    include_weekend BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (plan_id) REFERENCES plans(id) ON DELETE CASCADE
);

-- 治疗通知表
CREATE TABLE communications (
    id VARCHAR(50) PRIMARY KEY,
    patient_id VARCHAR(50) NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    patient_name VARCHAR(100) NOT NULL,
    patient_phone VARCHAR(20) NOT NULL,
    content TEXT NOT NULL,
    type VARCHAR(50) NOT NULL,
    sender VARCHAR(50) NOT NULL,
    creation_date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
);

-- 创建索引以提高查询性能
CREATE INDEX idx_patients_phone ON patients(phone);
CREATE INDEX idx_patients_status ON patients(status);
CREATE INDEX idx_plans_patient_id ON plans(patient_id);
CREATE INDEX idx_plans_status ON plans(status);
CREATE INDEX idx_schedules_patient_id ON schedules(patient_id);
CREATE INDEX idx_schedules_plan_id ON schedules(plan_id);
CREATE INDEX idx_communications_patient_id ON communications(patient_id);
CREATE INDEX idx_communications_creation_date ON communications(creation_date);

-- 启用行级安全性（RLS）
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE communications ENABLE ROW LEVEL SECURITY;

-- 允许所有用户读取数据（生产环境需要更严格的策略）
CREATE POLICY "允许所有用户读取患者" ON patients FOR SELECT USING (true);
CREATE POLICY "允许所有用户插入患者" ON patients FOR INSERT WITH CHECK (true);
CREATE POLICY "允许所有用户更新患者" ON patients FOR UPDATE USING (true);
CREATE POLICY "允许所有用户删除患者" ON patients FOR DELETE USING (true);

CREATE POLICY "允许所有用户读取计划" ON plans FOR SELECT USING (true);
CREATE POLICY "允许所有用户插入计划" ON plans FOR INSERT WITH CHECK (true);
CREATE POLICY "允许所有用户更新计划" ON plans FOR UPDATE USING (true);

CREATE POLICY "允许所有用户读取排程" ON schedules FOR SELECT USING (true);
CREATE POLICY "允许所有用户插入排程" ON schedules FOR INSERT WITH CHECK (true);
CREATE POLICY "允许所有用户更新排程" ON schedules FOR UPDATE USING (true);

CREATE POLICY "允许所有用户读取通知" ON communications FOR SELECT USING (true);
CREATE POLICY "允许所有用户插入通知" ON communications FOR INSERT WITH CHECK (true);

-- 启用实时功能
ALTER PUBLICATION supabase_realtime ADD TABLE patients;
ALTER PUBLICATION supabase_realtime ADD TABLE plans;
ALTER PUBLICATION supabase_realtime ADD TABLE schedules;
ALTER PUBLICATION supabase_realtime ADD TABLE communications;