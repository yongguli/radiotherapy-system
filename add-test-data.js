// 测试数据脚本
// 在浏览器控制台执行，添加测试患者数据

async function addTestData() {
    const testPatients = [
        {
            id: 'P001',
            name: '张三',
            gender: '男',
            age: 45,
            phone: '13800138000',
            diagnosis: '肺癌',
            radiotherapy_site: '胸部',
            registration_date: '2025-03-20',
            status: '待治疗'
        },
        {
            id: 'P002',
            name: '李四',
            gender: '女',
            age: 52,
            phone: '13800138001',
            diagnosis: '乳腺癌',
            radiotherapy_site: '乳腺',
            registration_date: '2025-03-21',
            status: '待治疗'
        },
        {
            id: 'P003',
            name: '王五',
            gender: '男',
            age: 38,
            phone: '13800138002',
            diagnosis: '鼻咽癌',
            radiotherapy_site: '鼻咽部',
            registration_date: '2025-03-22',
            status: '待治疗'
        }
    ];

    const testPlans = [
        {
            id: 'PL001',
            patient_id: 'P001',
            target_area: '胸部肿瘤',
            total_dose: 60.00,
            fraction_dose: 2.00,
            total_fractions: 30,
            status: '已确认'
        },
        {
            id: 'PL002',
            patient_id: 'P002',
            target_area: '乳腺肿瘤',
            total_dose: 50.00,
            fraction_dose: 2.50,
            total_fractions: 20,
            status: '已确认'
        },
        {
            id: 'PL003',
            patient_id: 'P003',
            target_area: '鼻咽部肿瘤',
            total_dose: 70.00,
            fraction_dose: 2.33,
            total_fractions: 30,
            status: '已确认'
        }
    ];

    const testSchedules = [
        {
            id: 'S001',
            patient_id: 'P001',
            plan_id: 'PL001',
            start_date: '2025-03-27',
            total_fractions: 30,
            completed_fractions: 0,
            include_weekend: false
        },
        {
            id: 'S002',
            patient_id: 'P002',
            plan_id: 'PL002',
            start_date: '2025-03-27',
            total_fractions: 20,
            completed_fractions: 0,
            include_weekend: false
        },
        {
            id: 'S003',
            patient_id: 'P003',
            plan_id: 'PL003',
            start_date: '2025-03-27',
            total_fractions: 30,
            completed_fractions: 0,
            include_weekend: false
        }
    ];

    try {
        console.log('开始添加测试数据...');

        // 添加患者
        for (const patient of testPatients) {
            const result = await db.patients.create(patient);
            console.log('添加患者:', patient.name, result);
        }

        // 添加治疗计划
        for (const plan of testPlans) {
            const result = await db.plans.create(plan);
            console.log('添加计划:', plan.id, result);
        }

        // 添加排程
        for (const schedule of testSchedules) {
            const result = await db.schedules.create(schedule);
            console.log('添加排程:', schedule.id, result);
        }

        console.log('测试数据添加完成！');
        alert('测试数据添加成功！\n\n已添加3个患者、3个治疗计划、3个排程。\n\n测试手机号：\n- 13800138000（张三）\n- 13800138001（李四）\n- 13800138002（王五）\n\n现在可以使用这些手机号登录测试了！');

    } catch (error) {
        console.error('添加测试数据失败:', error);
        alert('添加测试数据失败：' + error.message);
    }
}

// 导出函数
if (typeof window !== 'undefined') {
    window.addTestData = addTestData;
    console.log('addTestData函数已加载到window对象');
    console.log('在浏览器控制台执行：addTestData()');
}