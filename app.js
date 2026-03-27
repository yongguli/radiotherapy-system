class RadiotherapySystem {
    constructor() {
        this.patients = [];
        this.plans = [];
        this.treatmentRecords = [];
        this.paymentRecords = [];
        this.communicationRecords = [];
        this.schedules = [];
        this.currentRole = null;
        this.currentPatientId = null;
        this.currentPlanId = null;
    }

    init() {
        this.loadFromStorage();
        this.setupEventListeners();
        this.addSampleData();
    }

    loadFromStorage() {
        const storedPatients = localStorage.getItem('radiotherapy_patients');
        const storedPlans = localStorage.getItem('radiotherapy_plans');
        const storedTreatmentRecords = localStorage.getItem('radiotherapy_treatmentRecords');
        const storedPaymentRecords = localStorage.getItem('radiotherapy_paymentRecords');
        const storedCommunicationRecords = localStorage.getItem('radiotherapy_communicationRecords');
        const storedSchedules = localStorage.getItem('radiotherapy_schedules');

        if (storedPatients) this.patients = JSON.parse(storedPatients);
        if (storedPlans) this.plans = JSON.parse(storedPlans);
        if (storedTreatmentRecords) this.treatmentRecords = JSON.parse(storedTreatmentRecords);
        if (storedPaymentRecords) this.paymentRecords = JSON.parse(storedPaymentRecords);
        if (storedCommunicationRecords) this.communicationRecords = JSON.parse(storedCommunicationRecords);
        if (storedSchedules) this.schedules = JSON.parse(storedSchedules);
    }

    saveToStorage() {
        localStorage.setItem('radiotherapy_patients', JSON.stringify(this.patients));
        localStorage.setItem('radiotherapy_plans', JSON.stringify(this.plans));
        localStorage.setItem('radiotherapy_treatmentRecords', JSON.stringify(this.treatmentRecords));
        localStorage.setItem('radiotherapy_paymentRecords', JSON.stringify(this.paymentRecords));
        localStorage.setItem('radiotherapy_communicationRecords', JSON.stringify(this.communicationRecords));
        localStorage.setItem('radiotherapy_schedules', JSON.stringify(this.schedules));
    }

    addSampleData() {
        if (this.patients.length === 0) {
            this.patients.push({
                id: 'P001',
                name: '张三',
                gender: '男',
                age: 45,
                phone: '13800138001',
                diagnosis: '肺癌',
                registrationDate: '2026-03-20',
                status: '治疗中'
            });
            this.patients.push({
                id: 'P002',
                name: '李四',
                gender: '女',
                age: 52,
                phone: '13800138002',
                diagnosis: '乳腺癌',
                registrationDate: '2026-03-21',
                status: '待治疗'
            });
        }
        this.saveToStorage();
    }

    setupEventListeners() {
        document.querySelectorAll('.role-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const role = e.currentTarget.dataset.role;
                this.selectRole(role);
            });
        });
    }

    selectRole(role) {
        this.currentRole = role;
        
        const roleSelection = document.getElementById('roleSelection');
        if (roleSelection) {
            roleSelection.classList.add('hidden');
        }
        
        document.querySelectorAll('.panel').forEach(panel => {
            panel.classList.remove('active');
        });
        
        const panelMap = {
            'doctor': 'doctorPanel',
            'physicist': 'physicistPanel',
            'nurse': 'nursePanel',
            'technician': 'technicianPanel',
            'cashier': 'cashierPanel',
            'coordinator': 'coordinatorPanel',
            'patient': 'patientPanel'
        };
        
        const targetPanel = document.getElementById(panelMap[role]);
        if (targetPanel) {
            targetPanel.classList.remove('hidden');
            targetPanel.classList.add('active');
        }
        
        this.showWelcomeMessage(role);
    }

    showWelcomeMessage(role) {
        const welcomeMessages = {
            'doctor': {
                title: '欢迎使用医生工作台',
                content: `
                    <div class="alert alert-info">
                        <h3>👋 欢迎使用医生工作台</h3>
                        <p>您可以进行以下操作：</p>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li><strong>登记患者</strong> - 录入新患者的基本信息</li>
                            <li><strong>画靶区</strong> - 为患者绘制靶区并设置剂量</li>
                            <li><strong>审批计划</strong> - 审核物理师制作的放疗计划</li>
                        </ul>
                    </div>
                    <div class="info-card">
                        <h3>📊 当前统计</h3>
                        <div class="info-row">
                            <span class="info-label">总患者数:</span>
                            <span class="info-value">${this.patients.length} 人</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">待画靶区:</span>
                            <span class="info-value">${this.patients.filter(p => p.status === '待靶区').length} 人</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">待审批计划:</span>
                            <span class="info-value">${this.plans.filter(p => p.status === '待审批').length} 个</span>
                        </div>
                    </div>
                `
            },
            'physicist': {
                title: '欢迎使用物理师工作台',
                content: `
                    <div class="alert alert-info">
                        <h3>👋 欢迎使用物理师工作台</h3>
                        <p>您可以进行以下操作：</p>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li><strong>制作计划</strong> - 根据靶区信息制作放疗计划</li>
                            <li><strong>计划确认</strong> - 确认医生批准的治疗计划</li>
                            <li><strong>排程管理</strong> - 为患者安排治疗时间表</li>
                        </ul>
                    </div>
                    <div class="info-card">
                        <h3>📊 当前统计</h3>
                        <div class="info-row">
                            <span class="info-label">待制作计划:</span>
                            <span class="info-value">${this.patients.filter(p => p.status === '待计划').length} 人</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">待确认计划:</span>
                            <span class="info-value">${this.plans.filter(p => p.status === '已批准').length} 个</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">待排程:</span>
                            <span class="info-value">${this.patients.filter(p => p.status === '待排程').length} 人</span>
                        </div>
                    </div>
                `
            },
            'nurse': {
                title: '欢迎使用护士工作台',
                content: `
                    <div class="alert alert-info">
                        <h3>👋 欢迎使用护士工作台</h3>
                        <p>您可以进行以下操作：</p>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li><strong>患者护理</strong> - 记录患者的护理情况</li>
                            <li><strong>协助治疗</strong> - 协助技师完成治疗过程</li>
                        </ul>
                    </div>
                    <div class="info-card">
                        <h3>📊 当前统计</h3>
                        <div class="info-row">
                            <span class="info-label">总患者数:</span>
                            <span class="info-value">${this.patients.length} 人</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">治疗中:</span>
                            <span class="info-value">${this.patients.filter(p => p.status === '治疗中' || p.status === '待治疗').length} 人</span>
                        </div>
                    </div>
                `
            },
            'technician': {
                title: '欢迎使用技师工作台',
                content: `
                    <div class="alert alert-info">
                        <h3>👋 欢迎使用技师工作台</h3>
                        <p>您可以进行以下操作：</p>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li><strong>调用计划</strong> - 查看并执行待治疗计划</li>
                            <li><strong>记录放疗次数</strong> - 查看历史治疗记录</li>
                        </ul>
                    </div>
                    <div class="info-card">
                        <h3>📊 当前统计</h3>
                        <div class="info-row">
                            <span class="info-label">待执行计划:</span>
                            <span class="info-value">${this.schedules.filter(s => s.status !== '已完成').length} 个</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">已完成治疗:</span>
                            <span class="info-value">${this.treatmentRecords.length} 次</span>
                        </div>
                    </div>
                `
            },
            'cashier': {
                title: '欢迎使用收费员工作台',
                content: `
                    <div class="alert alert-info">
                        <h3>👋 欢迎使用收费员工作台</h3>
                        <p>您可以进行以下操作：</p>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li><strong>收费管理</strong> - 根据治疗次数收取费用</li>
                            <li><strong>收费记录</strong> - 查看历史收费记录</li>
                        </ul>
                    </div>
                    <div class="info-card">
                        <h3>📊 当前统计</h3>
                        <div class="info-row">
                            <span class="info-label">待收费患者:</span>
                            <span class="info-value">${this.patients.filter(p => {
                                const records = this.treatmentRecords.filter(tr => tr.patientId === p.id);
                                const paidRecords = this.paymentRecords.filter(pr => pr.patientId === p.id);
                                return records.length > paidRecords.length;
                            }).length} 人</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">总收费金额:</span>
                            <span class="info-value">¥${this.paymentRecords.reduce((sum, r) => sum + r.amount, 0)}</span>
                        </div>
                    </div>
                `
            },
            'coordinator': {
                title: '欢迎使用协调员工作台',
                content: `
                    <div class="alert alert-info">
                        <h3>👋 欢迎使用协调员工作台</h3>
                        <p>您可以进行以下操作：</p>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li><strong>患者沟通</strong> - 记录与患者的沟通情况</li>
                            <li><strong>沟通记录</strong> - 查看历史沟通记录</li>
                        </ul>
                    </div>
                    <div class="info-card">
                        <h3>📊 当前统计</h3>
                        <div class="info-row">
                            <span class="info-label">总患者数:</span>
                            <span class="info-value">${this.patients.length} 人</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">沟通记录:</span>
                            <span class="info-value">${this.communicationRecords.length} 条</span>
                        </div>
                    </div>
                `
            }
        };

        const contentAreaMap = {
            'doctor': 'doctorContent',
            'physicist': 'physicistContent',
            'nurse': 'nurseContent',
            'technician': 'technicianContent',
            'cashier': 'cashierContent',
            'coordinator': 'coordinatorContent'
        };

        const contentArea = document.getElementById(contentAreaMap[role]);
        if (contentArea && welcomeMessages[role]) {
            contentArea.innerHTML = welcomeMessages[role].content;
        }
    }

    generateId(prefix) {
        return prefix + Date.now().toString(36).toUpperCase();
    }

    showRoleSelection() {
        this.currentRole = null;
        document.getElementById('roleSelection').classList.remove('hidden');
        document.querySelectorAll('.panel').forEach(panel => panel.classList.remove('active'));
    }

    showModal(content) {
        document.getElementById('modalBody').innerHTML = content;
        document.getElementById('modal').classList.add('active');
    }

    closeModal() {
        document.getElementById('modal').classList.remove('active');
    }
}

const system = new RadiotherapySystem();

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM加载完成，初始化系统');
    system.init();
});

function showRoleSelection() {
    system.showRoleSelection();
}

function closeModal() {
    system.closeModal();
}

function selectBodyPart(btn) {
    console.log('selectBodyPart被调用，部位:', btn.dataset.part);
    document.querySelectorAll('.body-part-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    document.getElementById('selectedBodyPart').value = btn.dataset.part;
    
    const medicalAdviceGroup = document.getElementById('medicalAdviceGroup');
    console.log('医嘱组元素:', medicalAdviceGroup);
    
    if (medicalAdviceGroup) {
        medicalAdviceGroup.style.display = 'block';
        console.log('已设置display为block');
    }
    
    const doseLimits = {
        '头部': {
            title: '头部放疗剂量限制',
            content: '晶体小于6G, 眼睛小于45G, 脊髓小于40G, 腮腺小于45G, 视神经小于54G, PTV95大于95%剂量'
        },
        '胸部': {
            title: '胸部放疗剂量限制',
            content: '心脏40%小于30G, 肺20%小于28G, 脊髓小于45G, 食管小于50G'
        },
        '腹部': {
            title: '腹部放疗剂量限制',
            content: '肾脏50%小于45G, 肝脏小于40G, 脊髓小于45G, 小肠小于45G'
        },
        '肺部': {
            title: '肺部放疗剂量限制',
            content: '全肺体积小于28G, 脊髓小于45G, 食管小于54G'
        },
        '四肢': {
            title: '四肢放疗剂量限制',
            content: '关节小于50G, 骨骼小于30G, 脊髓小于45G'
        }
    };
    
    const limit = doseLimits[btn.dataset.part];
    console.log('剂量限制信息:', limit);
    
    const medicalAdvice = document.getElementById('medicalAdvice');
    console.log('医嘱textarea元素:', medicalAdvice);
    
    if (limit && medicalAdvice) {
        medicalAdvice.value = `${limit.title}\n\n${limit.content}`;
        console.log('已设置医嘱内容:', medicalAdvice.value);
    }
}

function showPatientRegistration() {
    console.log('showPatientRegistration函数开始执行');
    const content = `
        <h2>登记患者</h2>
        <form id="patientRegistrationForm">
            <div class="form-group">
                <label>患者姓名</label>
                <input type="text" id="patientName" required>
            </div>
            <div class="form-group">
                <label>性别</label>
                <select id="patientGender" required>
                    <option value="">请选择</option>
                    <option value="男">男</option>
                    <option value="女">女</option>
                </select>
            </div>
            <div class="form-group">
                <label>年龄</label>
                <input type="number" id="patientAge" required min="0" max="150">
            </div>
            <div class="form-group">
                <label>手机号</label>
                <input type="tel" id="patientPhone" required>
            </div>
            <div class="form-group">
                <label>患者放疗部位</label>
                <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                    <button type="button" class="body-part-btn" data-part="头部" onclick="console.log('头部按钮被点击'); try { selectBodyPart(this); } catch(e) { console.error('selectBodyPart错误:', e); }">头部</button>
                    <button type="button" class="body-part-btn" data-part="胸部" onclick="console.log('胸部按钮被点击'); try { selectBodyPart(this); } catch(e) { console.error('selectBodyPart错误:', e); }">胸部</button>
                    <button type="button" class="body-part-btn" data-part="腹部" onclick="console.log('腹部按钮被点击'); try { selectBodyPart(this); } catch(e) { console.error('selectBodyPart错误:', e); }">腹部</button>
                    <button type="button" class="body-part-btn" data-part="肺部" onclick="console.log('肺部按钮被点击'); try { selectBodyPart(this); } catch(e) { console.error('selectBodyPart错误:', e); }">肺部</button>
                    <button type="button" class="body-part-btn" data-part="四肢" onclick="console.log('四肢按钮被点击'); try { selectBodyPart(this); } catch(e) { console.error('selectBodyPart错误:', e); }">四肢</button>
                </div>
                <input type="hidden" id="selectedBodyPart" required>
            </div>
            <div class="form-group" id="medicalAdviceGroup" style="display: none;">
                <label>医嘱信息</label>
                <textarea id="medicalAdvice" rows="4" required></textarea>
            </div>
            <button type="submit" class="btn-submit">登记</button>
        </form>
    `;
    console.log('准备调用showModal');
    system.showModal(content);
    console.log('showModal调用完成');

    document.getElementById('patientRegistrationForm').addEventListener('submit', (e) => {
        e.preventDefault();
        console.log('表单提交事件触发');
        const patient = {
            id: system.generateId('P'),
            name: document.getElementById('patientName').value,
            gender: document.getElementById('patientGender').value,
            age: parseInt(document.getElementById('patientAge').value),
            phone: document.getElementById('patientPhone').value,
            diagnosis: document.getElementById('patientDiagnosis')?.value || '',
            bodyPart: document.getElementById('selectedBodyPart').value,
            medicalAdvice: document.getElementById('medicalAdvice').value,
            registrationDate: new Date().toISOString().split('T')[0],
            status: '待靶区'
        };
        console.log('患者数据:', patient);
        system.patients.push(patient);
        system.saveToStorage();
        system.closeModal();
        showDoctorPatients();
    });
}

function showTargetArea() {
    const patientsWithoutTarget = system.patients.filter(p => 
        p.status === '待靶区' || p.status === '靶区绘制中'
    );
    
    if (patientsWithoutTarget.length === 0) {
        const content = `
            <h2>画靶区</h2>
            <div class="alert alert-info">暂无需要画靶区的患者</div>
        `;
        system.showModal(content);
        return;
    }

    let patientList = patientsWithoutTarget.map(p => `
        <div class="info-card">
            <h3>${p.name} (${p.id})</h3>
            <div class="info-row">
                <span class="info-label">诊断:</span>
                <span class="info-value">${p.diagnosis}</span>
            </div>
            <div class="info-row">
                <span class="info-label">状态:</span>
                <span class="info-value"><span class="status-badge status-${p.status === '待靶区' ? 'pending' : 'inprogress'}">${p.status}</span></span>
            </div>
            <button class="action-btn" onclick="drawTargetArea('${p.id}')">画靶区</button>
        </div>
    `).join('');

    const content = `
        <h2>画靶区</h2>
        <div>${patientList}</div>
    `;
    system.showModal(content);
}

function drawTargetArea(patientId) {
    const patient = system.patients.find(p => p.id === patientId);
    const content = `
        <h2>画靶区 - ${patient.name}</h2>
        <form id="targetAreaForm">
            <div class="form-group">
                <label>患者放疗部位</label>
                <select id="targetBodyPart" onchange="updateMedicalAdvice(this.value)">
                    <option value="">请选择部位</option>
                    <option value="头部" ${patient.bodyPart === '头部' ? 'selected' : ''}>头部</option>
                    <option value="胸部" ${patient.bodyPart === '胸部' ? 'selected' : ''}>胸部</option>
                    <option value="腹部" ${patient.bodyPart === '腹部' ? 'selected' : ''}>腹部</option>
                    <option value="肺部" ${patient.bodyPart === '肺部' ? 'selected' : ''}>肺部</option>
                    <option value="四肢" ${patient.bodyPart === '四肢' ? 'selected' : ''}>四肢</option>
                </select>
            </div>
            <div class="form-group">
                <label>医嘱信息</label>
                <textarea id="targetMedicalAdvice" rows="4">${patient.medicalAdvice || ''}</textarea>
            </div>
            <div class="form-group">
                <label>靶区名称</label>
                <input type="text" id="targetName" required placeholder="如：GTV、CTV、PTV">
            </div>
            <div class="form-group">
                <label>靶区描述</label>
                <textarea id="targetDescription" required placeholder="描述靶区位置和范围"></textarea>
            </div>
            <div class="form-group">
                <label>处方剂量 (Gy)</label>
                <input type="number" id="prescribedDose" required min="0" step="0.1">
            </div>
            <div class="form-group">
                <label>分割次数</label>
                <input type="number" id="fractionCount" required min="1">
            </div>
            <button type="submit" class="btn-submit">保存靶区</button>
        </form>
    `;
    system.showModal(content);

    const doseLimits = {
        '头部': {
            title: '头部放疗剂量限制',
            content: '晶体小于6G, 眼睛小于45G, 脊髓小于40G, 腮腺小于45G, 视神经小于54G, PTV95大于95%剂量'
        },
        '胸部': {
            title: '胸部放疗剂量限制',
            content: '心脏40%小于30G, 肺20%小于28G, 脊髓小于45G, 食管小于50G'
        },
        '腹部': {
            title: '腹部放疗剂量限制',
            content: '肾脏50%小于45G, 肝脏小于40G, 脊髓小于45G, 小肠小于45G'
        },
        '肺部': {
            title: '肺部放疗剂量限制',
            content: '全肺体积小于28G, 脊髓小于45G, 食管小于54G'
        },
        '四肢': {
            title: '四肢放疗剂量限制',
            content: '关节小于50G, 骨骼小于30G, 脊髓小于45G'
        }
    };

    window.updateMedicalAdvice = function(bodyPart) {
        const limit = doseLimits[bodyPart];
        if (limit) {
            document.getElementById('targetMedicalAdvice').value = `${limit.title}\n\n${limit.content}`;
        }
    };

    document.getElementById('targetAreaForm').addEventListener('submit', (e) => {
        e.preventDefault();
        patient.targetArea = {
            name: document.getElementById('targetName').value,
            description: document.getElementById('targetDescription').value,
            prescribedDose: parseFloat(document.getElementById('prescribedDose').value),
            fractionCount: parseInt(document.getElementById('fractionCount').value),
            completedDate: new Date().toISOString().split('T')[0]
        };
        patient.status = '待计划';
        system.saveToStorage();
        system.closeModal();
        showTargetArea();
    });
}

function showPlanApproval() {
    const pendingPlans = system.plans.filter(p => p.status === '待审批');
    
    if (pendingPlans.length === 0) {
        const content = `
            <h2>审批放疗计划</h2>
            <div class="alert alert-info">暂无待审批的计划</div>
        `;
        system.showModal(content);
        return;
    }

    let planList = pendingPlans.map(plan => {
        const patient = system.patients.find(p => p.id === plan.patientId);
        return `
            <div class="info-card">
                <h3>${patient.name} - 计划 ${plan.id}</h3>
                <div class="info-row">
                    <span class="info-label">诊断:</span>
                    <span class="info-value">${patient.diagnosis}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">靶区:</span>
                    <span class="info-value">${patient.targetArea?.name || '未设置'}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">处方剂量:</span>
                    <span class="info-value">${plan.dose} Gy</span>
                </div>
                <div class="info-row">
                    <span class="info-label">分割次数:</span>
                    <span class="info-value">${plan.fractionCount} 次</span>
                </div>
                <div class="info-row">
                    <span class="info-label">物理师:</span>
                    <span class="info-value">${plan.physicist}</span>
                </div>
                <button class="action-btn" onclick="approvePlan('${plan.id}', true)">批准</button>
                <button class="action-btn" onclick="approvePlan('${plan.id}', false)">拒绝</button>
            </div>
        `;
    }).join('');

    const content = `
        <h2>审批放疗计划</h2>
        <div>${planList}</div>
    `;
    system.showModal(content);
}

function approvePlan(planId, approved) {
    const plan = system.plans.find(p => p.id === planId);
    const patient = system.patients.find(p => p.id === plan.patientId);
    
    plan.status = approved ? '已批准' : '已拒绝';
    plan.approvalDate = new Date().toISOString().split('T')[0];
    
    if (approved) {
        patient.status = '待确认';
    } else {
        patient.status = '靶区绘制中';
    }
    
    system.saveToStorage();
    system.closeModal();
    showPlanApproval();
}

function showPlanCreation() {
    const patientsWithTarget = system.patients.filter(p => 
        p.status === '待计划' && p.targetArea
    );
    
    if (patientsWithTarget.length === 0) {
        const content = `
            <h2>制作放疗计划</h2>
            <div class="alert alert-info">暂无需要制作计划的患者</div>
        `;
        system.showModal(content);
        return;
    }

    let patientList = patientsWithTarget.map(p => `
        <div class="info-card">
            <h3>${p.name} (${p.id})</h3>
            <div class="info-row">
                <span class="info-label">诊断:</span>
                <span class="info-value">${p.diagnosis}</span>
            </div>
            <div class="info-row">
                <span class="info-label">靶区:</span>
                <span class="info-value">${p.targetArea.name}</span>
            </div>
            <div class="info-row">
                <span class="info-label">处方剂量:</span>
                <span class="info-value">${p.targetArea.prescribedDose} Gy</span>
            </div>
            <button class="action-btn" onclick="createPlan('${p.id}')">制作计划</button>
        </div>
    `).join('');

    const content = `
        <h2>制作放疗计划</h2>
        <div>${patientList}</div>
    `;
    system.showModal(content);
}

function createPlan(patientId) {
    const patient = system.patients.find(p => p.id === patientId);
    const content = `
        <h2>制作放疗计划 - ${patient.name}</h2>
        <form id="planCreationForm">
            <div class="form-group">
                <label>患者放疗部位</label>
                <input type="text" id="patientBodyPart" value="${patient.bodyPart || ''}" readonly style="background-color: #f5f5f5;">
            </div>
            <div class="form-group">
                <label>医嘱信息</label>
                <textarea id="patientMedicalAdvice" rows="4" readonly style="background-color: #f5f5f5;">${patient.medicalAdvice || ''}</textarea>
            </div>
            <div class="form-group">
                <label>靶区名称</label>
                <input type="text" id="targetAreaName" value="${patient.targetArea.name}" readonly style="background-color: #f5f5f5;">
            </div>
            <div class="form-group">
                <label>靶区描述</label>
                <textarea id="targetAreaDesc" readonly style="background-color: #f5f5f5;">${patient.targetArea.description || ''}</textarea>
            </div>
            <div class="form-group">
                <label>计划名称</label>
                <input type="text" id="planName" required value="P1_IMRT">
            </div>
            <div class="form-group">
                <label>总剂量 (Gy)</label>
                <input type="number" id="planDose" required min="0" step="0.1" value="${patient.targetArea.prescribedDose}">
            </div>
            <div class="form-group">
                <label>分割次数</label>
                <input type="number" id="planFractionCount" required min="1" value="${patient.targetArea.fractionCount}">
            </div>
            <div class="form-group">
                <label>单次剂量 (Gy)</label>
                <input type="number" id="planFractionDose" required min="0" step="0.1" readonly>
            </div>
            <div class="form-group">
                <label>计划描述</label>
                <textarea id="planDescription"></textarea>
            </div>
            <button type="submit" class="btn-submit">提交计划</button>
        </form>
    `;
    system.showModal(content);

    const doseInput = document.getElementById('planDose');
    const fractionCountInput = document.getElementById('planFractionCount');
    const fractionDoseInput = document.getElementById('planFractionDose');

    const updateFractionDose = () => {
        const dose = parseFloat(doseInput.value) || 0;
        const count = parseInt(fractionCountInput.value) || 1;
        fractionDoseInput.value = (dose / count).toFixed(2);
    };

    doseInput.addEventListener('input', updateFractionDose);
    fractionCountInput.addEventListener('input', updateFractionDose);
    updateFractionDose();

    document.getElementById('planCreationForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const plan = {
            id: system.generateId('PL'),
            patientId: patientId,
            name: document.getElementById('planName').value,
            dose: parseFloat(document.getElementById('planDose').value),
            fractionCount: parseInt(document.getElementById('planFractionCount').value),
            fractionDose: parseFloat(document.getElementById('planFractionDose').value),
            description: document.getElementById('planDescription').value,
            physicist: '物理师',
            creationDate: new Date().toISOString().split('T')[0],
            status: '待审批'
        };
        system.plans.push(plan);
        patient.status = '待审批';
        system.saveToStorage();
        system.closeModal();
        showPlanCreation();
    });
}

function showPlanConfirmation() {
    const approvedPlans = system.plans.filter(p => p.status === '已批准');
    
    if (approvedPlans.length === 0) {
        const content = `
            <h2>计划确认</h2>
            <div class="alert alert-info">暂无需要确认的计划</div>
        `;
        system.showModal(content);
        return;
    }

    let planList = approvedPlans.map(plan => {
        const patient = system.patients.find(p => p.id === plan.patientId);
        return `
            <div class="info-card">
                <h3>${patient.name} - 计划 ${plan.id}</h3>
                <div class="info-row">
                    <span class="info-label">总剂量:</span>
                    <span class="info-value">${plan.dose} Gy</span>
                </div>
                <div class="info-row">
                    <span class="info-label">分割次数:</span>
                    <span class="info-value">${plan.fractionCount} 次</span>
                </div>
                <div class="info-row">
                    <span class="info-label">单次剂量:</span>
                    <span class="info-value">${plan.fractionDose} Gy</span>
                </div>
                <button class="action-btn" onclick="confirmPlan('${plan.id}')">确认计划</button>
            </div>
        `;
    }).join('');

    const content = `
        <h2>计划确认</h2>
        <div>${planList}</div>
    `;
    system.showModal(content);
}

function confirmPlan(planId) {
    const plan = system.plans.find(p => p.id === planId);
    const patient = system.patients.find(p => p.id === plan.patientId);
    
    plan.status = '已确认';
    plan.confirmationDate = new Date().toISOString().split('T')[0];
    patient.status = '待排程';
    
    system.saveToStorage();
    system.closeModal();
    showPlanConfirmation();
}

function showScheduling() {
    const patientsForScheduling = system.patients.filter(p => {
        const hasConfirmedPlan = system.plans.some(pl => pl.patientId === p.id && pl.status === '已确认');
        const hasSchedule = system.schedules.some(s => s.patientId === p.id);
        return (p.status === '待排程' || p.status === '待治疗') && hasConfirmedPlan && !hasSchedule;
    });
    
    if (patientsForScheduling.length === 0) {
        const content = `
            <h2>排程管理</h2>
            <div class="alert alert-info">暂无需要排程的患者</div>
        `;
        system.showModal(content);
        return;
    }

    let patientList = patientsForScheduling.map(p => {
        const plan = system.plans.find(pl => pl.patientId === p.id && pl.status === '已确认');
        return `
            <div class="info-card">
                <h3>${p.name} (${p.id})</h3>
                <div class="info-row">
                    <span class="info-label">状态:</span>
                    <span class="info-value"><span class="status-badge status-${p.status === '待排程' ? 'pending' : 'inprogress'}">${p.status}</span></span>
                </div>
                <div class="info-row">
                    <span class="info-label">计划:</span>
                    <span class="info-value">${plan?.name || '无'}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">总次数:</span>
                    <span class="info-value">${plan?.fractionCount || 0} 次</span>
                </div>
                <button class="action-btn" onclick="schedulePatient('${p.id}')">排程</button>
            </div>
        `;
    }).join('');

    const content = `
        <h2>排程管理</h2>
        <div>${patientList}</div>
    `;
    system.showModal(content);
}

function schedulePatient(patientId) {
    const patient = system.patients.find(p => p.id === patientId);
    const plan = system.plans.find(p => p.patientId === patientId && p.status === '已确认');
    
    const content = `
        <h2>排程 - ${patient.name}</h2>
        <form id="schedulingForm">
            <div class="form-group">
                <label>分割次数</label>
                <input type="number" id="totalFractions" value="${plan.fractionCount}" required min="1">
            </div>
            <div class="form-group">
                <label>开始日期</label>
                <input type="date" id="startDate" required>
            </div>
            <div class="form-group">
                <label>是否包含周六周日</label>
                <div style="display: flex; align-items: center;">
                    <input type="checkbox" id="includeWeekend" onchange="generateTreatmentSchedule()" style="width: 24px; height: 24px; margin-right: 2px; cursor: pointer;">
                    <span style="margin-left: 0;">勾选后包含周六和周日</span>
                </div>
            </div>
            <div class="form-group">
                <label>治疗周期</label>
                <div id="treatmentSchedule" style="max-height: 300px; overflow-y: auto; border: 1px solid #ddd; padding: 10px; border-radius: 5px;">
                    <p style="color: #666;">请选择开始日期</p>
                </div>
            </div>
            <div class="form-group">
                <label>备注</label>
                <textarea id="scheduleNote"></textarea>
            </div>
            <button type="submit" class="btn-submit">创建排程</button>
        </form>
    `;
    system.showModal(content);

    window.generateTreatmentSchedule = function() {
        const startDate = document.getElementById('startDate').value;
        const includeWeekend = document.getElementById('includeWeekend').checked;
        const totalFractions = parseInt(document.getElementById('totalFractions').value) || 0;
        const scheduleDiv = document.getElementById('treatmentSchedule');
        
        if (!startDate || totalFractions === 0) {
            scheduleDiv.innerHTML = '<p style="color: #666;">请选择开始日期</p>';
            return;
        }
        
        let scheduleHTML = '';
        let currentDate = new Date(startDate);
        let scheduledCount = 0;
        
        while (scheduledCount < totalFractions) {
            const weekDay = currentDate.getDay();
            const isWeekend = weekDay === 0 || weekDay === 6;
            
            if (!includeWeekend && isWeekend) {
                currentDate.setDate(currentDate.getDate() + 1);
                continue;
            }
            
            scheduledCount++;
            const dateStr = currentDate.toISOString().split('T')[0];
            const weekDayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
            
            scheduleHTML += `
                <div style="padding: 8px; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-weight: 500;">第${scheduledCount}次</span>
                    <span>${dateStr}</span>
                    <span style="color: #666; font-size: 0.9em;">${weekDayNames[weekDay]}</span>
                </div>
            `;
            
            currentDate.setDate(currentDate.getDate() + 1);
        }
        
        scheduleDiv.innerHTML = scheduleHTML;
    };

    document.getElementById('startDate').addEventListener('change', generateTreatmentSchedule);
    document.getElementById('includeWeekend').addEventListener('change', generateTreatmentSchedule);
    document.getElementById('schedulingForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const schedule = {
            id: system.generateId('S'),
            patientId: patientId,
            planId: plan.id,
            startDate: document.getElementById('startDate').value,
            includeWeekend: document.getElementById('includeWeekend').checked,
            note: document.getElementById('scheduleNote').value,
            totalFractions: plan.fractionCount,
            completedFractions: 0,
            status: '待治疗',
            creationDate: new Date().toISOString().split('T')[0]
        };
        system.schedules.push(schedule);
        patient.status = '待治疗';
        system.saveToStorage();
        system.closeModal();
        showScheduling();
    });
}

function showPlanExecution() {
    const scheduledPatients = system.schedules.filter(s => s.status !== '已完成');
    
    if (scheduledPatients.length === 0) {
        const content = `
            <h2>调用放疗计划</h2>
            <div class="alert alert-info">暂无待执行的计划</div>
        `;
        system.showModal(content);
        return;
    }

    let scheduleList = scheduledPatients.map(s => {
        const patient = system.patients.find(p => p.id === s.patientId);
        const plan = system.plans.find(p => p.id === s.planId);
        return `
            <div class="info-card" onclick="notifyPatient('${s.id}')" style="cursor: pointer;">
                <h3>${patient.name} - 计划 ${plan.id}</h3>
                <div class="info-row">
                    <span class="info-label">已完成:</span>
                    <span class="info-value">${s.completedFractions}/${s.totalFractions} 次</span>
                </div>
                <div class="info-row">
                    <span class="info-label">单次剂量:</span>
                    <span class="info-value">${plan.fractionDose} Gy</span>
                </div>
                <div class="info-row">
                    <span class="info-label">点击卡片发送通知</span>
                    <span class="info-value" style="color: #666; font-size: 0.9em;">↓</span>
                </div>
            </div>
        `;
    }).join('');

    const content = `
        <h2>调用放疗计划</h2>
        <div>${scheduleList}</div>
    `;
    system.showModal(content);
}

function notifyPatient(scheduleId) {
    const schedule = system.schedules.find(s => s.id === scheduleId);
    const patient = system.patients.find(p => p.id === schedule.patientId);
    
    const communication = {
        id: system.generateId('C'),
        patientId: patient.id,
        patientName: patient.name,
        patientPhone: patient.phone,
        content: '治疗请准备',
        type: '治疗通知',
        sender: '技师',
        creationDate: new Date().toISOString().split('T')[0]
    };
    system.communicationRecords.push(communication);
    system.saveToStorage();
    
    alert(`已发送治疗通知给患者 ${patient.name}\n手机号：${patient.phone}\n\n${communication.content}`);
    
    playVoiceNotification(`${patient.name}，治疗请准备`);
}

function playVoiceNotification(text) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'zh-CN';
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.volume = 1;
        
        window.speechSynthesis.speak(utterance);
    }
}

function executePlan(scheduleId) {
    const schedule = system.schedules.find(s => s.id === scheduleId);
    const patient = system.patients.find(p => p.id === schedule.patientId);
    const plan = system.plans.find(p => p.id === schedule.planId);
    
    const content = `
        <h2>执行治疗 - ${patient.name}</h2>
        <div class="info-card">
            <h3>计划信息</h3>
            <div class="info-row">
                <span class="info-label">计划ID:</span>
                <span class="info-value">${plan.id}</span>
            </div>
            <div class="info-row">
                <span class="info-label">总剂量:</span>
                <span class="info-value">${plan.dose} Gy</span>
            </div>
            <div class="info-row">
                <span class="info-label">单次剂量:</span>
                <span class="info-value">${plan.fractionDose} Gy</span>
            </div>
            <div class="info-row">
                <span class="info-label">当前进度:</span>
                <span class="info-value">${schedule.completedFractions}/${schedule.totalFractions} 次</span>
            </div>
        </div>
        <form id="executionForm">
            <div class="form-group">
                <label>治疗日期</label>
                <input type="date" id="treatmentDate" required value="${new Date().toISOString().split('T')[0]}">
            </div>
            <div class="form-group">
                <label>治疗时间</label>
                <input type="time" id="executionTime" required>
            </div>
            <div class="form-group">
                <label>治疗备注</label>
                <textarea id="executionNote"></textarea>
            </div>
            <button type="submit" class="btn-submit">确认执行</button>
        </form>
    `;
    system.showModal(content);

    document.getElementById('executionForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const patient = system.patients.find(p => p.id === schedule.patientId);
        
        const record = {
            id: system.generateId('TR'),
            patientId: schedule.patientId,
            planId: schedule.planId,
            scheduleId: scheduleId,
            fractionNumber: schedule.completedFractions + 1,
            treatmentDate: document.getElementById('treatmentDate').value,
            treatmentTime: document.getElementById('executionTime').value,
            dose: plan.fractionDose,
            note: document.getElementById('executionNote').value,
            technician: '技师',
            creationDate: new Date().toISOString().split('T')[0]
        };
        system.treatmentRecords.push(record);
        
        schedule.completedFractions++;
        if (schedule.completedFractions >= schedule.totalFractions) {
            schedule.status = '已完成';
            patient.status = '治疗完成';
        }
        
        system.saveToStorage();
        
        const communication = {
            id: system.generateId('C'),
            patientId: patient.id,
            patientName: patient.name,
            patientPhone: patient.phone,
            content: `您好，${patient.name}，您今天的放疗治疗已准备就绪，请按时到达治疗室。治疗时间：${document.getElementById('treatmentDate').value} ${document.getElementById('executionTime').value}`,
            type: '治疗通知',
            sender: '技师',
            creationDate: new Date().toISOString().split('T')[0]
        };
        system.communicationRecords.push(communication);
        system.saveToStorage();
        
        alert(`已发送治疗通知给患者 ${patient.name}\n手机号：${patient.phone}\n\n${communication.content}`);
        
        system.closeModal();
        showPlanExecution();
    });
}

function showTempRegister() {
    const content = `
        <h2>临时登记新患者</h2>
        <form id="tempRegisterForm">
            <div class="form-group">
                <label>患者姓名</label>
                <input type="text" id="tempPatientName" required>
            </div>
            <div class="form-group">
                <label>年龄</label>
                <input type="number" id="tempPatientAge" required min="1">
            </div>
            <div class="form-group">
                <label>手机号</label>
                <input type="tel" id="tempPatientPhone" required pattern="[0-9]{11}">
            </div>
            <div class="form-group">
                <label>放疗部位</label>
                <select id="tempRadiotherapySite" required>
                    <option value="">请选择</option>
                    <option value="头部">头部</option>
                    <option value="胸部">胸部</option>
                    <option value="腹部">腹部</option>
                    <option value="肺部">肺部</option>
                    <option value="四肢">四肢</option>
                </select>
            </div>
            <div class="form-group">
                <label>总次数</label>
                <input type="number" id="tempFractionCount" required min="1">
            </div>
            <div class="form-group">
                <label>单次剂量</label>
                <input type="number" id="tempFractionDose" required min="0.1" step="0.1">
            </div>
            <div class="form-group">
                <label>备注</label>
                <textarea id="tempRegisterNote"></textarea>
            </div>
            <button type="submit" class="btn-submit">登记患者</button>
        </form>
    `;
    system.showModal(content);

    document.getElementById('tempRegisterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const patient = {
            id: system.generateId('P'),
            name: document.getElementById('tempPatientName').value,
            age: document.getElementById('tempPatientAge').value,
            phone: document.getElementById('tempPatientPhone').value,
            radiotherapySite: document.getElementById('tempRadiotherapySite').value,
            status: '待治疗',
            registrationDate: new Date().toISOString().split('T')[0],
            isTemp: true
        };
        system.patients.push(patient);
        
        const plan = {
            id: system.generateId('PL'),
            patientId: patient.id,
            name: '临时计划',
            dose: parseFloat(document.getElementById('tempFractionDose').value) * parseInt(document.getElementById('tempFractionCount').value),
            fractionDose: parseFloat(document.getElementById('tempFractionDose').value),
            fractionCount: parseInt(document.getElementById('tempFractionCount').value),
            description: '临时治疗计划',
            status: '已确认',
            creationDate: new Date().toISOString().split('T')[0]
        };
        system.plans.push(plan);
        
        system.saveToStorage();
        system.closeModal();
        alert('患者登记成功！已创建临时计划，可以直接排程。');
    });
}

function showTempTreatment() {
    const patients = system.patients.filter(p => p.status === '待治疗' || p.status === '治疗中');
    
    if (patients.length === 0) {
        const content = `
            <h2>临时添加治疗</h2>
            <div class="alert alert-info">暂无待治疗的患者</div>
        `;
        system.showModal(content);
        return;
    }

    let patientList = patients.map(p => {
        const schedule = system.schedules.find(s => s.patientId === p.id && s.status !== '已完成');
        const plan = schedule ? system.plans.find(pl => pl.id === schedule.planId) : null;
        return `
            <div class="info-card">
                <h3>${p.name} (${p.id})</h3>
                <div class="info-row">
                    <span class="info-label">状态:</span>
                    <span class="info-value"><span class="status-badge status-${p.status === '待治疗' ? 'pending' : 'inprogress'}">${p.status}</span></span>
                </div>
                ${schedule ? `
                <div class="info-row">
                    <span class="info-label">计划:</span>
                    <span class="info-value">${plan?.id || '无'}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">已完成:</span>
                    <span class="info-value">${schedule?.completedFractions || 0}/${schedule?.totalFractions || 0} 次</span>
                </div>
                ` : ''}
                <button class="action-btn" onclick="addTempTreatment('${p.id}')">添加治疗</button>
            </div>
        `;
    }).join('');

    const content = `
        <h2>临时添加治疗</h2>
        <div>${patientList}</div>
    `;
    system.showModal(content);
}

function addTempTreatment(patientId) {
    const patient = system.patients.find(p => p.id === patientId);
    const schedule = system.schedules.find(s => s.patientId === patientId && s.status !== '已完成');
    const plan = schedule ? system.plans.find(pl => pl.id === schedule.planId) : null;
    
    const content = `
        <h2>添加治疗 - ${patient.name}</h2>
        <form id="tempTreatmentForm">
            <div class="form-group">
                <label>患者姓名</label>
                <input type="text" value="${patient.name}" readonly style="background-color: #f5f5f5;">
            </div>
            <div class="form-group">
                <label>计划ID</label>
                <input type="text" value="${plan?.id || '无'}" readonly style="background-color: #f5f5f5;">
            </div>
            <div class="form-group">
                <label>单次剂量</label>
                <input type="number" value="${plan?.fractionDose || 0}" readonly style="background-color: #f5f5f5;">
            </div>
            <div class="form-group">
                <label>治疗日期</label>
                <input type="date" id="tempTreatmentDate" required>
            </div>
            <div class="form-group">
                <label>治疗时间</label>
                <input type="time" id="tempTreatmentTime" required>
            </div>
            <div class="form-group">
                <label>治疗备注</label>
                <textarea id="tempTreatmentNote"></textarea>
            </div>
            <button type="submit" class="btn-submit">确认添加</button>
        </form>
    `;
    system.showModal(content);

    document.getElementById('tempTreatmentForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const record = {
            id: system.generateId('TR'),
            patientId: patientId,
            planId: plan?.id || '',
            scheduleId: schedule?.id || '',
            fractionNumber: (schedule?.completedFractions || 0) + 1,
            treatmentDate: document.getElementById('tempTreatmentDate').value,
            treatmentTime: document.getElementById('tempTreatmentTime').value,
            dose: plan?.fractionDose || 0,
            note: document.getElementById('tempTreatmentNote').value,
            technician: '技师',
            creationDate: new Date().toISOString().split('T')[0],
            isTemp: true
        };
        system.treatmentRecords.push(record);
        
        if (schedule) {
            schedule.completedFractions++;
            if (schedule.completedFractions >= schedule.totalFractions) {
                schedule.status = '已完成';
                patient.status = '治疗完成';
            }
        }
        
        system.saveToStorage();
        system.closeModal();
        showTempTreatment();
    });
}

function showTreatmentRecord() {
    if (system.treatmentRecords.length === 0) {
        const content = `
            <h2>治疗记录</h2>
            <div class="alert alert-info">暂无治疗记录</div>
        `;
        system.showModal(content);
        return;
    }

    let recordsHtml = system.treatmentRecords.map(record => {
        const patient = system.patients.find(p => p.id === record.patientId);
        const plan = system.plans.find(p => p.id === record.planId);
        return `
            <div class="info-card">
                <h3>${patient.name} - 第 ${record.fractionNumber} 次治疗</h3>
                <div class="info-row">
                    <span class="info-label">治疗日期:</span>
                    <span class="info-value">${record.treatmentDate}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">治疗时间:</span>
                    <span class="info-value">${record.treatmentTime}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">剂量:</span>
                    <span class="info-value">${record.dose} Gy</span>
                </div>
                <div class="info-row">
                    <span class="info-label">技师:</span>
                    <span class="info-value">${record.technician}</span>
                </div>
            </div>
        `;
    }).join('');

    const content = `
        <h2>治疗记录</h2>
        <div>${recordsHtml}</div>
    `;
    system.showModal(content);
}

function showPaymentCollection() {
    const patientsWithTreatment = system.patients.filter(p => {
        const records = system.treatmentRecords.filter(tr => tr.patientId === p.id);
        return records.length > 0;
    });
    
    if (patientsWithTreatment.length === 0) {
        const content = `
            <h2>收费管理</h2>
            <div class="alert alert-info">暂无需要收费的患者</div>
        `;
        system.showModal(content);
        return;
    }

    let patientList = patientsWithTreatment.map(p => {
        const records = system.treatmentRecords.filter(tr => tr.patientId === p.id);
        const paidRecords = system.paymentRecords.filter(pr => pr.patientId === p.id);
        const unpaidCount = records.length - paidRecords.length;
        
        if (unpaidCount <= 0) return '';
        
        return `
            <div class="info-card">
                <h3>${p.name} (${p.id})</h3>
                <div class="info-row">
                    <span class="info-label">已治疗次数:</span>
                    <span class="info-value">${records.length} 次</span>
                </div>
                <div class="info-row">
                    <span class="info-label">已收费次数:</span>
                    <span class="info-value">${paidRecords.length} 次</span>
                </div>
                <div class="info-row">
                    <span class="info-label">待收费次数:</span>
                    <span class="info-value">${unpaidCount} 次</span>
                </div>
                <button class="action-btn" onclick="collectPayment('${p.id}', ${unpaidCount})">收费</button>
            </div>
        `;
    }).join('');

    const content = `
        <h2>收费管理</h2>
        <div>${patientList}</div>
    `;
    system.showModal(content);
}

function collectPayment(patientId, count) {
    const patient = system.patients.find(p => p.id === patientId);
    const records = system.treatmentRecords.filter(tr => tr.patientId === patientId);
    const paidRecords = system.paymentRecords.filter(pr => pr.patientId === patientId);
    const pricePerFraction = 500;
    
    const content = `
        <h2>收费 - ${patient.name}</h2>
        <div class="info-card">
            <h3>收费信息</h3>
            <div class="info-row">
                <span class="info-label">待收费次数:</span>
                <span class="info-value">${count} 次</span>
            </div>
            <div class="info-row">
                <span class="info-label">单价:</span>
                <span class="info-value">¥${pricePerFraction} / 次</span>
            </div>
            <div class="info-row">
                <span class="info-label">总金额:</span>
                <span class="info-value">¥${count * pricePerFraction}</span>
            </div>
        </div>
        <form id="paymentForm">
            <div class="form-group">
                <label>收费次数</label>
                <input type="number" id="paymentCount" required min="1" max="${count}" value="${count}">
            </div>
            <div class="form-group">
                <label>支付方式</label>
                <select id="paymentMethod" required>
                    <option value="cash">现金</option>
                    <option value="card">刷卡</option>
                    <option value="mobile">移动支付</option>
                </select>
            </div>
            <div class="form-group">
                <label>备注</label>
                <textarea id="paymentNote"></textarea>
            </div>
            <button type="submit" class="btn-submit">确认收费</button>
        </form>
    `;
    system.showModal(content);

    document.getElementById('paymentForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const paymentCount = parseInt(document.getElementById('paymentCount').value);
        const totalAmount = paymentCount * pricePerFraction;
        
        const payment = {
            id: system.generateId('PAY'),
            patientId: patientId,
            count: paymentCount,
            amount: totalAmount,
            paymentMethod: document.getElementById('paymentMethod').value,
            note: document.getElementById('paymentNote').value,
            cashier: '收费员',
            paymentDate: new Date().toISOString().split('T')[0]
        };
        system.paymentRecords.push(payment);
        system.saveToStorage();
        system.closeModal();
        showPaymentCollection();
    });
}

function showPaymentHistory() {
    if (system.paymentRecords.length === 0) {
        const content = `
            <h2>收费记录</h2>
            <div class="alert alert-info">暂无收费记录</div>
        `;
        system.showModal(content);
        return;
    }

    let recordsHtml = system.paymentRecords.map(record => {
        const patient = system.patients.find(p => p.id === record.patientId);
        return `
            <div class="info-card">
                <h3>${patient.name} - 收费记录 ${record.id}</h3>
                <div class="info-row">
                    <span class="info-label">收费次数:</span>
                    <span class="info-value">${record.count} 次</span>
                </div>
                <div class="info-row">
                    <span class="info-label">金额:</span>
                    <span class="info-value">¥${record.amount}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">支付方式:</span>
                    <span class="info-value">${record.paymentMethod}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">收费日期:</span>
                    <span class="info-value">${record.paymentDate}</span>
                </div>
            </div>
        `;
    }).join('');

    const content = `
        <h2>收费记录</h2>
        <div>${recordsHtml}</div>
    `;
    system.showModal(content);
}

function showPatientContact() {
    if (system.patients.length === 0) {
        const content = `
            <h2>患者沟通</h2>
            <div class="alert alert-info">暂无患者信息</div>
        `;
        system.showModal(content);
        return;
    }

    let patientList = system.patients.map(p => `
        <div class="info-card">
            <h3>${p.name} (${p.id})</h3>
            <div class="info-row">
                <span class="info-label">联系电话:</span>
                <span class="info-value">${p.phone}</span>
            </div>
            <div class="info-row">
                <span class="info-label">诊断:</span>
                <span class="info-value">${p.diagnosis}</span>
            </div>
            <div class="info-row">
                <span class="info-label">状态:</span>
                <span class="info-value"><span class="status-badge status-${p.status === '治疗完成' ? 'completed' : 'inprogress'}">${p.status}</span></span>
            </div>
            <button class="action-btn" onclick="recordCommunication('${p.id}')">记录沟通</button>
        </div>
    `).join('');

    const content = `
        <h2>患者沟通</h2>
        <div>${patientList}</div>
    `;
    system.showModal(content);
}

function recordCommunication(patientId) {
    const patient = system.patients.find(p => p.id === patientId);
    
    const content = `
        <h2>记录沟通 - ${patient.name}</h2>
        <form id="communicationForm">
            <div class="form-group">
                <label>沟通日期</label>
                <input type="date" id="commDate" required value="${new Date().toISOString().split('T')[0]}">
            </div>
            <div class="form-group">
                <label>沟通方式</label>
                <select id="commMethod" required>
                    <option value="phone">电话</option>
                    <option value="visit">面谈</option>
                    <option value="message">短信</option>
                    <option value="wechat">微信</option>
                </select>
            </div>
            <div class="form-group">
                <label>沟通内容</label>
                <textarea id="commContent" required placeholder="记录沟通的具体内容"></textarea>
            </div>
            <div class="form-group">
                <label>患者反馈</label>
                <textarea id="patientFeedback" placeholder="记录患者的反馈意见"></textarea>
            </div>
            <div class="form-group">
                <label>后续跟进</label>
                <textarea id="followUp" placeholder="需要后续跟进的事项"></textarea>
            </div>
            <button type="submit" class="btn-submit">保存记录</button>
        </form>
    `;
    system.showModal(content);

    document.getElementById('communicationForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const comm = {
            id: system.generateId('C'),
            patientId: patientId,
            communicationDate: document.getElementById('commDate').value,
            method: document.getElementById('commMethod').value,
            content: document.getElementById('commContent').value,
            patientFeedback: document.getElementById('patientFeedback').value,
            followUp: document.getElementById('followUp').value,
            coordinator: '协调员',
            creationDate: new Date().toISOString().split('T')[0]
        };
        system.communicationRecords.push(comm);
        system.saveToStorage();
        system.closeModal();
        showPatientContact();
    });
}

function showCommunicationHistory() {
    if (system.communicationRecords.length === 0) {
        const content = `
            <h2>沟通记录</h2>
            <div class="alert alert-info">暂无沟通记录</div>
        `;
        system.showModal(content);
        return;
    }

    let recordsHtml = system.communicationRecords.map(record => {
        const patient = system.patients.find(p => p.id === record.patientId);
        return `
            <div class="info-card">
                <h3>${patient.name} - ${record.communicationDate}</h3>
                <div class="info-row">
                    <span class="info-label">沟通方式:</span>
                    <span class="info-value">${record.method}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">沟通内容:</span>
                    <span class="info-value">${record.content}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">患者反馈:</span>
                    <span class="info-value">${record.patientFeedback || '无'}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">后续跟进:</span>
                    <span class="info-value">${record.followUp || '无'}</span>
                </div>
            </div>
        `;
    }).join('');

    const content = `
        <h2>沟通记录</h2>
        <div>${recordsHtml}</div>
    `;
    system.showModal(content);
}

function showPatientCare() {
    if (system.patients.length === 0) {
        const content = `
            <h2>患者护理</h2>
            <div class="alert alert-info">暂无患者信息</div>
        `;
        system.showModal(content);
        return;
    }

    let patientList = system.patients.map(p => `
        <div class="info-card">
            <h3>${p.name} (${p.id})</h3>
            <div class="info-row">
                <span class="info-label">诊断:</span>
                <span class="info-value">${p.diagnosis}</span>
            </div>
            <div class="info-row">
                <span class="info-label">状态:</span>
                <span class="info-value"><span class="status-badge status-${p.status === '治疗完成' ? 'completed' : 'inprogress'}">${p.status}</span></span>
            </div>
            <button class="action-btn" onclick="recordCare('${p.id}')">记录护理</button>
        </div>
    `).join('');

    const content = `
        <h2>患者护理</h2>
        <div>${patientList}</div>
    `;
    system.showModal(content);
}

function recordCare(patientId) {
    const patient = system.patients.find(p => p.id === patientId);
    
    const content = `
        <h2>记录护理 - ${patient.name}</h2>
        <form id="careForm">
            <div class="form-group">
                <label>护理日期</label>
                <input type="date" id="careDate" required value="${new Date().toISOString().split('T')[0]}">
            </div>
            <div class="form-group">
                <label>护理内容</label>
                <textarea id="careContent" required placeholder="记录护理的具体内容"></textarea>
            </div>
            <div class="form-group">
                <label>患者状况</label>
                <textarea id="patientCondition" placeholder="记录患者的身体状况"></textarea>
            </div>
            <div class="form-group">
                <label>注意事项</label>
                <textarea id="careNotes" placeholder="需要注意的事项"></textarea>
            </div>
            <button type="submit" class="btn-submit">保存记录</button>
        </form>
    `;
    system.showModal(content);

    document.getElementById('careForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const care = {
            id: system.generateId('N'),
            patientId: patientId,
            careDate: document.getElementById('careDate').value,
            content: document.getElementById('careContent').value,
            patientCondition: document.getElementById('patientCondition').value,
            careNotes: document.getElementById('careNotes').value,
            nurse: '护士',
            creationDate: new Date().toISOString().split('T')[0]
        };
        if (!system.careRecords) system.careRecords = [];
        system.careRecords.push(care);
        system.saveToStorage();
        system.closeModal();
        showPatientCare();
    });
}

function showTreatmentAssist() {
    const patientsInTreatment = system.patients.filter(p => 
        p.status === '治疗中' || p.status === '待治疗'
    );
    
    if (patientsInTreatment.length === 0) {
        const content = `
            <h2>协助治疗</h2>
            <div class="alert alert-info">暂无需要协助治疗的患者</div>
        `;
        system.showModal(content);
        return;
    }

    let patientList = patientsInTreatment.map(p => `
        <div class="info-card">
            <h3>${p.name} (${p.id})</h3>
            <div class="info-row">
                <span class="info-label">诊断:</span>
                <span class="info-value">${p.diagnosis}</span>
            </div>
            <div class="info-row">
                <span class="info-label">状态:</span>
                <span class="info-value"><span class="status-badge status-inprogress">${p.status}</span></span>
            </div>
            <button class="action-btn" onclick="assistTreatment('${p.id}')">协助治疗</button>
        </div>
    `).join('');

    const content = `
        <h2>协助治疗</h2>
        <div>${patientList}</div>
    `;
    system.showModal(content);
}

function assistTreatment(patientId) {
    const patient = system.patients.find(p => p.id === patientId);
    
    const content = `
        <h2>协助治疗 - ${patient.name}</h2>
        <form id="assistForm">
            <div class="form-group">
                <label>协助日期</label>
                <input type="date" id="assistDate" required value="${new Date().toISOString().split('T')[0]}">
            </div>
            <div class="form-group">
                <label>协助内容</label>
                <textarea id="assistContent" required placeholder="记录协助的具体内容"></textarea>
            </div>
            <div class="form-group">
                <label>患者反应</label>
                <textarea id="patientReaction" placeholder="记录患者的治疗反应"></textarea>
            </div>
            <button type="submit" class="btn-submit">保存记录</button>
        </form>
    `;
    system.showModal(content);

    document.getElementById('assistForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const assist = {
            id: system.generateId('A'),
            patientId: patientId,
            assistDate: document.getElementById('assistDate').value,
            content: document.getElementById('assistContent').value,
            patientReaction: document.getElementById('patientReaction').value,
            nurse: '护士',
            creationDate: new Date().toISOString().split('T')[0]
        };
        if (!system.assistRecords) system.assistRecords = [];
        system.assistRecords.push(assist);
        system.saveToStorage();
        system.closeModal();
        showTreatmentAssist();
    });
}

function showDoctorPatients() {
    if (system.patients.length === 0) {
        const content = `
            <h2>患者列表</h2>
            <div class="alert alert-info">暂无患者信息</div>
        `;
        system.showModal(content);
        return;
    }

    let patientList = system.patients.map(p => `
        <div class="info-card">
            <h3>${p.name} (${p.id})</h3>
            <div class="info-row">
                <span class="info-label">性别:</span>
                <span class="info-value">${p.gender}</span>
            </div>
            <div class="info-row">
                <span class="info-label">年龄:</span>
                <span class="info-value">${p.age} 岁</span>
            </div>
            <div class="info-row">
                <span class="info-label">诊断:</span>
                <span class="info-value">${p.diagnosis}</span>
            </div>
            <div class="info-row">
                <span class="info-label">状态:</span>
                <span class="info-value"><span class="status-badge status-${p.status === '治疗完成' ? 'completed' : 'inprogress'}">${p.status}</span></span>
            </div>
        </div>
    `).join('');

    const content = `
        <h2>患者列表</h2>
        <div>${patientList}</div>
    `;
    system.showModal(content);
}

function showPatientLogin() {
    const content = `
        <h2>患者登录</h2>
        <form id="patientLoginForm">
            <div class="form-group">
                <label>手机号</label>
                <input type="tel" id="patientPhone" required pattern="[0-9]{11}" placeholder="请输入11位手机号">
            </div>
            <button type="submit" class="btn-submit">查询</button>
        </form>
    `;
    system.showModal(content);

    setTimeout(() => {
        const form = document.getElementById('patientLoginForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const phone = document.getElementById('patientPhone').value;
                const patient = system.patients.find(p => p.phone === phone);
                
                if (!patient) {
                    alert('未找到该手机号的患者信息，请检查后重试。');
                    return;
                }
                
                showPatientSchedule(patient);
            });
        }
    }, 100);
}

function showPatientSchedule(patient) {
    const schedule = system.schedules.find(s => s.patientId === patient.id);
    const plan = schedule ? system.plans.find(p => p.id === schedule.planId) : null;
    
    let scheduleHTML = '';
    if (schedule) {
        scheduleHTML = `
            <div class="info-card">
                <h3>治疗计划信息</h3>
                <div class="info-row">
                    <span class="info-label">计划ID:</span>
                    <span class="info-value">${plan?.id || '无'}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">总次数:</span>
                    <span class="info-value">${schedule.totalFractions} 次</span>
                </div>
                <div class="info-row">
                    <span class="info-label">已完成:</span>
                    <span class="info-value">${schedule.completedFractions} 次</span>
                </div>
                <div class="info-row">
                    <span class="info-label">开始日期:</span>
                    <span class="info-value">${schedule.startDate}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">包含周末:</span>
                    <span class="info-value">${schedule.includeWeekend ? '是' : '否'}</span>
                </div>
            </div>
        `;
    } else {
        scheduleHTML = `
            <div class="alert alert-info">暂无治疗计划，请等待医生安排。</div>
        `;
    }
    
    let content = `
        <h2>患者信息 - ${patient.name}</h2>
        <div class="info-card">
            <div class="info-row">
                <span class="info-label">患者ID:</span>
                <span class="info-value">${patient.id}</span>
            </div>
            <div class="info-row">
                <span class="info-label">年龄:</span>
                <span class="info-value">${patient.age} 岁</span>
            </div>
            <div class="info-row">
                <span class="info-label">放疗部位:</span>
                <span class="info-value">${patient.radiotherapySite || '未设置'}</span>
            </div>
            <div class="info-row">
                <span class="info-label">状态:</span>
                <span class="info-value"><span class="status-badge status-${patient.status === '治疗完成' ? 'completed' : 'inprogress'}">${patient.status}</span></span>
            </div>
        </div>
        ${scheduleHTML}
        
        <div class="info-card">
            <h3>治疗通知</h3>
    `;
    
    const patientCommunications = system.communicationRecords.filter(c => c.patientId === patient.id);
    
    if (patientCommunications.length > 0) {
        content += patientCommunications.map(c => `
            <div class="info-row" style="border-bottom:1px solid #eee; padding: 10px 0;">
                <span class="info-label">${c.creationDate}</span>
                <span class="info-value" style="color: red; font-weight: bold;">${c.content}</span>
            </div>
        `).join('');
    } else {
        content += `
            <div class="alert alert-info">暂无治疗通知</div>
        `;
    }
    
    content += `
        </div>
    `;
    
    system.showModal(content);
    
    if (patientCommunications.length > 0) {
        setTimeout(() => {
            playVoiceNotification('治疗请准备');
        }, 500);
    }
}

console.log('app.js加载完成');
console.log('showPatientRegistration函数存在:', typeof showPatientRegistration !== 'undefined');
console.log('showTargetArea函数存在:', typeof showTargetArea !== 'undefined');
console.log('showPlanApproval函数存在:', typeof showPlanApproval !== 'undefined');