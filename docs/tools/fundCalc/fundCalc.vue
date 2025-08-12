<template>
  <div class="form-container">
    <!-- 表单标题 -->
    <div class="form-title">贷款计算表单</div>

    <el-form
      ref="loanForm"
      :rules="rules"
      :model="formData"
      label-width="auto"
      label-position="right"
      class="loan-form"
      @submit.prevent="submitForm">
      <div class="form-row">
        <!-- 借款人公积金月缴存额 -->
        <el-form-item
          label="借款人公积金月缴存额(双边)"
          prop="monthlyContribution"
          class="form-section">
          <el-input
            v-model.number="formData.monthlyContribution"
            type="number"
            placeholder="请输入借款人公积金月缴存额"
            clearable />
        </el-form-item>

        <!-- 单位和个人缴存比例之和（%） -->
        <el-form-item
          label="单位和个人缴存比例之和（%）"
          prop="personalAndCompanyRate"
          class="form-section">
          <el-input
            v-model.number="formData.personalAndCompanyRate"
            type="number"
            placeholder="请输入比例（%）"
            clearable />
        </el-form-item>
      </div>

      <div class="form-row">
        <!-- 配偶公积金月缴存额 -->
        <el-form-item
          label="配偶公积金月缴存额(双边)"
          prop="spouseMonthlyContribution"
          class="form-section">
          <el-input
            v-model.number="formData.spouseMonthlyContribution"
            type="number"
            placeholder="请输入配偶公积金月缴存额"
            clearable />
        </el-form-item>

        <!-- 配偶单位和个人缴存比例之和（%） -->
        <el-form-item
          label="配偶单位和个人缴存比例之和（%）"
          prop="spouseRate"
          class="form-section">
          <el-input
            v-model.number="formData.spouseRate"
            type="number"
            placeholder="请输入配偶比例（%）"
            clearable />
        </el-form-item>
      </div>

      <div class="form-row">
        <!-- 借款人公积金缴存余额 -->
        <el-form-item
          label="借款人公积金缴存余额(元)"
          prop="borrowerBalance"
          class="form-section">
          <el-input
            v-model.number="formData.borrowerBalance"
            type="number"
            placeholder="请输入借款人余额"
            clearable />
        </el-form-item>

        <!-- 配偶公积金缴存余额 -->
        <el-form-item
          label="配偶公积金缴存余额(元)"
          prop="spouseBalance"
          class="form-section">
          <el-input
            v-model.number="formData.spouseBalance"
            type="number"
            placeholder="请输入配偶余额"
            clearable />
        </el-form-item>
      </div>

      <div class="form-row">
        <!-- 贷款年限 -->
        <el-form-item
          label="贷款年限(年)"
          prop="loanYears"
          class="form-section">
          <el-input
            v-model.number="formData.loanYears"
            type="number"
            placeholder="请输入贷款年限"
            clearable />
        </el-form-item>

        <!-- 缴存时间 -->
        <el-form-item
          label="缴存时间(月)"
          prop="depositTime"
          class="form-section">
          <el-input
            v-model.number="formData.depositTime"
            type="number"
            placeholder="请输入缴存时间"
            clearable
            @input="calculateTimeCoefficient" />
        </el-form-item>
      </div>

      <div class="form-center">
        <!-- 缴存时间系数 -->
        <el-form-item
          label="缴存时间系数"
          prop="timeCoefficient"
          class="form-section">
          <el-input v-model="formData.timeCoefficient" disabled />
          <small class="info-text">
            缴存时间在 6–12 个月，系数 0.5；12–24 个月 0.8；24–36 个月 1；36–60
            个月 1.2；>60 个月 1.5。
          </small>
        </el-form-item>
      </div>

      <!-- 提交按钮 -->
      <el-form-item class="form-center">
        <el-button type="primary" native-type="submit"> 计算贷款 </el-button>
      </el-form-item>
    </el-form>

    <!-- 结果弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      title="计算结果"
      width="50%"
      @close="dialogConfirm">
      <div>{{ content1 }}</div>
      <div>{{ content2 }}</div>
      <div>{{ content3 }}</div>
      <template #footer>
        <el-button type="primary" @click="dialogConfirm">确认</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { ElMessage } from 'element-plus'
import 'element-plus/dist/index.css'

export default {
  name: 'LoanCalculator',
  data() {
    return {
      dialogVisible: false,
      content1: '',
      content2: '',
      content3: '',
      formData: {
        monthlyContribution: null,
        personalAndCompanyRate: 24,
        spouseMonthlyContribution: 0,
        spouseRate: 0,
        borrowerBalance: null,
        spouseBalance: 0,
        loanYears: 30,
        depositTime: null,
        timeCoefficient: 1,
      },
      rules: {
        monthlyContribution: [
          {
            required: true,
            type: 'number',
            message: '请输入公积金月缴存额',
            trigger: 'blur',
          },
          {
            type: 'number',
            min: 0,
            max: 100000,
            message: '范围应在 0–100000 元',
            trigger: 'blur',
          },
        ],
        personalAndCompanyRate: [
          {
            required: true,
            type: 'number',
            message: '请输入缴存比例',
            trigger: 'blur',
          },
          {
            type: 'number',
            min: 5,
            max: 24,
            message: '比例应在 5%–24% 之间',
            trigger: 'blur',
          },
        ],
        spouseMonthlyContribution: [
          {
            type: 'number',
            min: 0,
            max: 100000,
            message: '范围应在 0–100000 元',
            trigger: 'blur',
          },
        ],
        spouseRate: [
          {
            type: 'number',
            min: 0,
            max: 24,
            message: '比例应在 0%–24% 之间',
            trigger: 'blur',
          },
        ],
        borrowerBalance: [
          {
            required: true,
            type: 'number',
            message: '请输入缴存余额',
            trigger: 'blur',
          },
          {
            type: 'number',
            min: 0,
            max: 10000000,
            message: '范围应在 0–10000000 元',
            trigger: 'blur',
          },
        ],
        spouseBalance: [
          {
            type: 'number',
            min: 0,
            max: 10000000,
            message: '范围应在 0–10000000 元',
            trigger: 'blur',
          },
        ],
        loanYears: [
          {
            required: true,
            type: 'number',
            message: '请输入贷款年限',
            trigger: 'blur',
          },
          {
            type: 'number',
            min: 1,
            max: 30,
            message: '年限应在 1–30 年',
            trigger: 'blur',
          },
        ],
        depositTime: [
          {
            required: true,
            type: 'number',
            message: '请输入缴存时间',
            trigger: 'blur',
          },
          {
            type: 'number',
            min: 0,
            max: 600,
            message: '时间应在 0–600 月',
            trigger: 'blur',
          },
        ],
      },
    };
  },
  methods: {
    // 按约束清洗输入并返回新对象
    sanitizeInputData() {
      const constraints = {
        monthlyContribution: { min: 0, max: 100000 },
        personalAndCompanyRate: { min: 5, max: 24, default: 24 },
        spouseMonthlyContribution: { min: 0, max: 100000 },
        spouseRate: { min: 0, max: 24 },
        borrowerBalance: { min: 0, max: 10000000 },
        spouseBalance: { min: 0, max: 10000000 },
        loanYears: { min: 1, max: 30, default: 30 },
        depositTime: { min: 0, max: 600 },
      };

      return Object.keys(this.formData).reduce((acc, key) => {
        let value = Number(this.formData[key]) || 0;
        const { min, max, default: defaultValue } = constraints[key] || {};

        if (typeof min === 'number') value = Math.max(min, value);
        if (typeof max === 'number') value = Math.min(max, value);
        // 如果原始是空且有 default，则赋默认
        if (this.formData[key] == null && defaultValue !== undefined) {
          value = defaultValue;
        }
        acc[key] = value;
        return acc;
      }, {});
    },

    // 时间系数计算
    calculateTimeCoefficient() {
      const t = Number(this.formData.depositTime) || 0;

      if (t > 60) {
        this.formData.timeCoefficient = 1.5;
      } else if (t > 36) {
        this.formData.timeCoefficient = 1.2;
      } else if (t > 24) {
        this.formData.timeCoefficient = 1.0;
      } else if (t > 12) {
        this.formData.timeCoefficient = 0.8;
      } else if (t > 6) {
        this.formData.timeCoefficient = 0.5;
      } else {
        // 若存缴时间不满6个月，可根据业务定义设置默认值，例如 0 或 0.5
        this.formData.timeCoefficient = 0;
      }
    },

    // 核心计算并弹窗
    submitForm() {
      this.$refs.loanForm.validate(valid => {
        if (valid) {
          this.calcLoan();
        }
      });
    },

    calcLoan() {
      try {
        const cleanData = this.sanitizeInputData();
        console.log(cleanData);

        // 公式一
        const den1 = cleanData.personalAndCompanyRate / 100 || 1;
        const den2 = cleanData.spouseRate / 100 || 1;
        const total1 =
          (cleanData.monthlyContribution / den1 +
            cleanData.spouseMonthlyContribution / den2) *
          0.35 *
          12 *
          cleanData.loanYears *
          cleanData.timeCoefficient;

        // 公式二
        const total2 =
          (cleanData.borrowerBalance + cleanData.spouseBalance) *
          20 *
          cleanData.timeCoefficient;

        const finalLimit = Math.min(total1, total2);

        this.content1 = `公式一（月缴存计算法）: ${total1.toLocaleString()} 元`;
        this.content2 = `公式二（账户余额计算法）: ${total2.toLocaleString()} 元 `;
        this.content3 = `最终可贷额度: ${finalLimit.toLocaleString()} 元`;

        this.dialogVisible = true;
        console.log(this.dialogVisible);
      } catch (err) {
        console.error(err);
        ElMessage.error('计算过程中发生错误，请检查输入数据');
      }
    },

    // 对话框确认按钮
    dialogConfirm() {
      this.dialogVisible = false;
    },
  },
};
</script>

<style scoped>
.form-container {
  padding: 20px;
  max-width: 1000px !important;
  width: 100% !important;
  margin: 0 auto !important;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  /* 确保容器能够突破主题限制 */
  min-width: 800px;
  /* 强制居中 */
  position: relative;
  left: 50%;
  transform: translateX(-50%);
}

/* 针对主题容器的特殊处理 - 覆盖主题媒体查询 */
:global(.vp-doc-container .container) {
  max-width: 1200px !important;
}

/* 强制覆盖主题的媒体查询限制 */
@media (min-width: 960px) {
  :global(.vp-doc-container:not(.has-sidebar) .container) {
    display: flex !important;
    justify-content: center !important;
    max-width: 1200px !important;
    width: 100% !important;
    margin: 0 auto !important;
  }
}

@media (min-width: 1200px) {
  :global(.vp-doc-container:not(.has-sidebar) .container) {
    display: flex !important;
    justify-content: center !important;
    max-width: 1400px !important;
    margin: 0 auto !important;
  }
  
  .form-container {
    max-width: 1200px !important;
    min-width: 1000px;
    margin: 0 auto !important;
  }
}

.form-title {
  margin-bottom: 30px;
  font-size: 24px;
  color: #409eff;
  font-weight: bold;
  text-align: center;
  border-bottom: 2px solid #409eff;
  padding-bottom: 15px;
}

.loan-form {
  width: 100%;
}

.form-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  gap: 20px;
}

.form-center {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.form-section {
  flex: 1;
  min-width: 0; /* 防止flex项目溢出 */
}

/* 增强Element Plus组件样式 */
:deep(.el-form-item__label) {
  font-weight: 600 !important;
  color: #333 !important;
  font-size: 14px !important;
  line-height: 1.4 !important;
}

:deep(.el-input) {
  width: 100% !important;
}

:deep(.el-input__wrapper) {
  min-height: 40px !important;
  padding: 8px 16px !important;
  border: 2px solid #e4e7ed !important;
  border-radius: 6px !important;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05) !important;
  transition: all 0.3s ease !important;
}

:deep(.el-input__wrapper:hover) {
  border-color: #c6e2ff !important;
  box-shadow: 0 2px 8px rgba(64, 158, 255, 0.2) !important;
}

:deep(.el-input__wrapper.is-focus) {
  border-color: #409eff !important;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2) !important;
}

:deep(.el-input__inner) {
  font-size: 16px !important;
  color: #333 !important;
  height: auto !important;
  line-height: 1.5 !important;
}

:deep(.el-input__inner::placeholder) {
  color: #a8abb2 !important;
  font-size: 14px !important;
}

/* 按钮样式 */
:deep(.el-button--primary) {
  background-color: #409eff !important;
  border-color: #409eff !important;
  padding: 12px 30px !important;
  font-size: 16px !important;
  font-weight: 600 !important;
  border-radius: 6px !important;
  box-shadow: 0 4px 8px rgba(64, 158, 255, 0.3) !important;
  transition: all 0.3s ease !important;
}

:deep(.el-button--primary:hover) {
  background-color: #66b1ff !important;
  border-color: #66b1ff !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 6px 12px rgba(64, 158, 255, 0.4) !important;
}

:deep(.el-button--primary:active) {
  transform: translateY(0) !important;
}

/* 表单项间距 */
:deep(.el-form-item) {
  margin-bottom: 24px !important;
}

:deep(.el-form-item__content) {
  line-height: normal !important;
}

/* 小提示文字样式 */
.info-text {
  color: #909399;
  font-size: 12px;
  line-height: 1.4;
  margin-top: 8px;
  display: block;
  padding: 8px 12px;
  background: #f5f7fa;
  border-radius: 4px;
  border-left: 3px solid #409eff;
}

/* 对话框样式增强 */
:deep(.el-dialog) {
  border-radius: 12px !important;
  overflow: hidden !important;
}

:deep(.el-dialog__header) {
  background: linear-gradient(135deg, #409eff, #66b1ff) !important;
  color: white !important;
  padding: 20px 24px !important;
}

:deep(.el-dialog__title) {
  color: white !important;
  font-weight: 600 !important;
  font-size: 18px !important;
}

:deep(.el-dialog__body) {
  padding: 30px 24px !important;
  font-size: 16px !important;
  line-height: 1.6 !important;
}

:deep(.el-dialog__body div) {
  margin-bottom: 12px;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 6px;
  border-left: 4px solid #409eff;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .form-container {
    padding: 15px;
    margin: 10px auto !important;
    min-width: auto !important;
    max-width: calc(100vw - 20px) !important;
    left: auto !important;
    transform: none !important;
    position: relative !important;
  }
  
  .form-row {
    flex-direction: column;
    gap: 0;
  }
  
  .form-section {
    margin-right: 0;
    margin-bottom: 15px;
  }
  
  .form-title {
    font-size: 20px;
  }
  
  :deep(.el-input__inner) {
    font-size: 16px !important;
  }
  
  :deep(.el-dialog) {
    width: 90% !important;
    margin: 5vh auto !important;
  }
}

@media (max-width: 959px) {
  .form-container {
    min-width: auto !important;
    max-width: 100% !important;
    left: auto !important;
    transform: none !important;
    margin: 0 auto !important;
  }
}

/* 禁用状态样式 */
:deep(.el-input.is-disabled .el-input__wrapper) {
  background-color: #f5f7fa !important;
  border-color: #e4e7ed !important;
  color: #909399 !important;
  cursor: not-allowed !important;
}

:deep(.el-input.is-disabled .el-input__inner) {
  color: #909399 !important;
  cursor: not-allowed !important;
}
</style>
