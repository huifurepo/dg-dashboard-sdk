<template>
  <el-drawer title="配置示例说明" :visible.sync="visible" direction="rtl" size="796px" :append-to-body="true">
    <div class="dialog-content">
      <h3 class="title">1.可配置项符号说明：</h3>
      <el-table
        :data="configData"
        style="border-right: 1px solid #e5e6eb; margin-bottom: 32px"
        :header-cell-style="{ 'font-size': '14px', color: '#1D2129', 'font-weight': 500 }"
        :cell-style="{ 'font-size': '14px', color: '#1D2129', 'font-weight': 400 }"
      >
        <el-table-column prop="name" label="名称" width="102"></el-table-column>
        <el-table-column prop="symbol" label="符号" width="66"></el-table-column>
        <el-table-column prop="example" label="格式输出示例">
          <template slot-scope="scope">
            <div v-if="scope.$index === 0">
              <div style="display: flex; flex-direction: column; align-items: flex-start">
                <div class="content">若9月30日、10月8日、10月9日为工作日，10月1日至10月7日为节假日。</div>
                <div style="font-weight: bold">该符号配置后显示情况</div>
                <div style="margin-top: 16px">&nbsp;(1) 10月8日接收到的结算摘要内容:</div>
                <div style="margin-top: 8px">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;若结算周期为T1，则显示：0930-1007</div>
                <div style="margin-top: 8px">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;若结算周期为D1，则显示：1007</div>
                <div style="margin-top: 16px">&nbsp;(2) 10月9日接收到的结算摘要内容:</div>
                <div style="margin-top: 8px">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;若结算周期为T1，则显示：1008</div>
                <div style="margin-top: 8px">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;若结算周期为D1，则显示：1008</div>
              </div>
            </div>
            <div v-else>
              {{ scope.row.example }}
            </div>
          </template>
        </el-table-column>
      </el-table>
      <div class="dashed-divider"></div>
      <h3 class="title">2.摘要内容定制格式：</h3>
      <div class="format-content">
        <p>
          <span class="subTitle">格式一：</span>
          <span class="content">汇付结算款，交易日期$$D，交易手续费$$TF</span>
          <el-button
            style="margin-left: 16px; color: #0d6eff"
            type="text"
            @click="copyExample('汇付结算款，交易日期$$D，交易手续费$$TF')"
            >复制
          </el-button>
        </p>
        <p>
          <span class="subTitle">格式二：</span>
          <span class="content">汇付结算款，交易日期$$D，交易手续费$$TF，$$SF</span>
          <el-button
            style="margin-left: 16px; color: #0d6eff"
            type="text"
            @click="copyExample('汇付结算款，交易日期$$D，交易手续费$$TF，$$SF')"
            >复制
          </el-button>
        </p>
        <p>
          <span class="subTitle">格式三：</span>
          <span class="content">汇付结算款，交易日期$$D，交易手续费$$TF，$$SF，$$ID，$$SD，$$SA，$$TA</span>
          <el-button
            style="margin-left: 16px; color: #0d6eff"
            type="text"
            @click="copyExample('汇付结算款，交易日期$$D，交易手续费$$TF，$$SF，$$ID，$$SD，$$SA，$$TA')"
            >复制
          </el-button>
        </p>
      </div>
      <div class="dashed-divider"></div>
      <h3 class="title">3.以10月9日结算款摘要内容为例：</h3>
      <div class="example-content">
        <p style="margin-bottom: 18px">
          <span class="subTitle">格式一的内容：</span
          ><span class="content">“汇付结算款，交易日期1008，交易手续费2.00元”</span>
        </p>
        <p style="margin-bottom: 18px">
          <span class="subTitle">格式二的内容：</span
          ><span class="content">“汇付结算款，交易日期1008，交易手续费2.00元，结算手续费1.00元”</span>
        </p>
        <p>
          <span class="subTitle">格式三的内容：</span
          ><span class="content"
            >结算款，交易日期1008，交易手续费2.00元，结算手续费1.00元，66660000123401，20240101
            12:00:00，结算金额1.00元，到账金额1.00元”</span
          >
        </p>
      </div>
    </div>
  </el-drawer>
</template>
<script>
export default {
  name: 'SettleAbstractDialog',
  props: {},
  data() {
    return {
      visible: false,
      configData: [
        {
          name: '交易日期',
          symbol: '$$D',
          example:
            '若9月30日、10月8日、10月9日为工作日，10月1日至10月7日为节假日。\n' +
            '该符号配置后显示情况\n' +
            ' (1) 10月8日接收到的结算摘要内容:\n' +
            '      若结算周期为T1，则显示：0930-1007\n' +
            '      若结算周期为D1，则显示：1007\n' +
            ' (2) 10月9日接收到的结算摘要内容:\n' +
            '      若结算周期为T1，则显示：1008\n' +
            '      若结算周期为D1，则显示：1008',
        },
        {
          name: '交易手续费',
          symbol: '$$TF',
          example: '显示：2.00。注若需展示汉字则需在配置时，配置：$$TF元，显示：2.00元',
        },
        {
          name: '结算手续费',
          symbol: '$$SF',
          example: '显示：1.00。注若需展示汉字则需在配置时，配置：$$SF元，显示：2.00元',
        },
        {
          name: '商户号',
          symbol: '$$ID',
          example: '显示：66660000123401',
        },
        {
          name: '出款时间',
          symbol: '$$SD',
          example: '时间格式：YYYYMMDD HH:MM:SS，显示：20240101 12:00:00',
        },
        {
          name: '结算金额',
          symbol: '$$SA',
          example:
            '商户账户结算出款金额，显示：1.00。注若需展示汉字则需在配置时，配置：结算金额$$SA元，显示：结算金额2.00元',
        },
        {
          name: '到账金额',
          symbol: '$$TA',
          example:
            '到账金额=结算金额-结算手续费，其中外扣时结算手续费为0，显示：1.00。注若需展示汉字则需在配置时，配置：到账金额$$TA元，显示：到账金额2.00元',
        },
        {
          name: '商户简称',
          symbol: '$$SN',
          example: '显示：简称',
        },
      ],
    };
  },
  methods: {
    //显示弹窗
    onShow() {
      this.visible = true;
    },
    //关闭弹窗
    onclose() {
      this.visible = false;
    },
    /**
     * 点击复制
     * @param {String} text
     */
    // eslint-disable-next-line consistent-return
    copyExample(text) {
      const exampleText = text;
      if (navigator.clipboard && window.isSecureContext) {
        // navigator clipboard 向剪贴板写文本
        return navigator.clipboard
          .writeText(exampleText || '')
          .then(() => {
            this.$message.success('复制成功');
          })
          .catch(() => {
            this.$message.warning('复制失败，请手动复制');
          });
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.dialog-content {
  padding: 20px;
}

.format-content {
  margin-top: 20px;
}

.example-content {
  margin-top: 20px;
}

::v-deep .el-drawer__header {
  padding: 12px 16px 12px 16px;
  border-bottom: 1px solid #e5e6eb;
  margin-bottom: 0;
  color: #1d2129;
  font-size: 16px;
  font-weight: 500;
}

.title {
  margin-top: 0;
  margin-bottom: 20px;
  font-size: 14px;
  font-weight: 500;
}

.content {
  margin-bottom: 16px;
  color: #1d2129;
  font-size: 14px;
}

.subTitle {
  color: #4e5969;
  font-size: 14px;
}

.dashed-divider {
  margin-bottom: 23px;
}
</style>
