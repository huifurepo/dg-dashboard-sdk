<template>
  <el-dialog
    :visible.sync="showColumnBox"
    title="编辑表格展示项"
    :width="mainWidth"
    :show-close="false"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
  >
    <div class="check-all">
      <el-checkbox
        v-model="checkAll"
        :indeterminate="isIndeterminate"
        class="all"
        @change="handleCheckAllChange"
        >全选</el-checkbox
      >
    </div>
    <div :class="['column-list', transfer ? 'transfer-box' : '']">
      <div class="column-check-list column-flex">
        <div class="list-title">
          <span class="check-num">{{ checkedColIn.length }}</span
          >已选字段(可拖动排序)
        </div>
        <div class="check-items-list">
          <el-checkbox-group
            v-model="checkedColIn"
            @change="handleCheckedColsChange"
          >
            <div
              v-for="(row, num) in columnData"
              :key="row.prop"
              draggable
              class="list-item"
              @dragenter="dragenter($event, num, 1)"
              @dragover="dragover($event, num)"
              @dragstart="dragstart(num)"
            >
              <el-checkbox :label="row.prop" :disabled="row.disabled">{{
                row.label
              }}</el-checkbox>
            </div>
          </el-checkbox-group>
        </div>
      </div>
      <div class="column-no-check-list column-flex">
        <div class="list-title">
          <span class="check-num">{{ columnOutData.length }}</span
          >未选字段(可拖动排序)
        </div>
        <div class="check-items-list">
          <el-checkbox-group
            v-model="checkedColOut"
            @change="outHandleCheckedColsChange"
          >
            <div
              v-for="(row, num) in columnOutData"
              :key="row.prop"
              draggable
              class="list-item"
              @dragenter="dragenter($event, num)"
              @dragover="dragover($event, num)"
              @dragstart="dragstart(num)"
            >
              <el-checkbox :label="row.prop" :disabled="row.disabled">{{
                row.label
              }}</el-checkbox>
            </div>
          </el-checkbox-group>
        </div>
      </div>
    </div>
    <div class="column_ctrl-box">
      <div class="ctrl-box-apply">
        <el-checkbox v-model="applyExport" class="ctrl_tip"
          >交易流水报表导出全部字段</el-checkbox
        >
      </div>
      <div class="column_ctrl-tip">
        <i class="el-icon-info mt10"></i>
        <div class="ctrl-tip-txt">
          若勾选，交易流水报表将导出全部表头字段，包括已选字段和未选字段。<br />若不勾选，交易流水报表将导出已选字段。
        </div>
      </div>
    </div>
    <div slot="footer">
      <el-button size="small" @click="reStoreData">取消</el-button>
      <el-button type="primary" size="small" @click="asyncData">确定</el-button>
    </div>
  </el-dialog>
</template>

<script>
// import { mapGetters } from 'vuex';
import { getDefinedConfig, setDefinedConfig } from "@/api/bff/definedConfig";
export default {
  name: "CustomColumnSer",
  props: {
    // 弹框开关
    propsColumnBoxShow: { type: Boolean, default: false }, // 服务同步key
    propsColumnConfigKey: {
      type: String,
      default: "custom-column-config-default",
    },
    //所有列
    propsColumnList: {
      type: Array,
      default() {
        return []; //元素格式：{key: '', name: ''}
      },
    },
    transfer: { type: Boolean, default: true }, // 开启左右穿梭
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      showColumnBox: false,
      dragIndex: "",
      enterIndex: "",
      columnData: [], // 已选数据
      columnOutData: [], // 未选数据
      initColumnData: null, // 初始化数据
      checkedColIn: [], // 已选
      oldCheckedColIn: [], // 老的已选
      checkedColOut: [], // 未选
      checkAll: false, //全选
      isIndeterminate: false,
      applyExport: true, // 同导出
      mainWidth: "600px", // 一行默认
      configKey: "", // 保存服务上的key
    };
  },
  computed: {
    // 获取操作员Id
    // ...mapGetters(['user_id']),
    user_id() {
      return this.$hfStore.getters.user_id;
    },
  },
  watch: {
    /**
     * 同步值
     */
    propsColumnBoxShow(val) {
      this.showColumnBox = val;
    },
    /**
     * 通知更新
     */
    showColumnBox(val) {
      this.$emit("update:propsColumnBoxShow", val);
    },
    /**
     * 同步键值
     */
    propsColumnConfigKey: {
      deep: true,
      immediate: true,
      /**
       * propsColumnConfigKey监听处理方法
       * @param {String} val 监听传入的新的值
       */
      handler: function (val) {
        // 存在数据
        if (val) {
          this.configKey = val + "_" + this.user_id;
        }
      },
    },
    /**
     * 同步选择项
     */
    propsColumnList: {
      deep: true,
      immediate: true,
      /**
       * propsColumnList监听处理方法
       * @param {Array} lists 监听传入的新的值
       */
      handler: function (lists) {
        // 存在数据
        if (lists) {
          this.handlerColumnData(lists);
        }
      },
    },
    columnData: {
      deep: true,
      immediate: true,
      /**
       * columnData监听处理方法
       * @param {Array} lists 监听传入的新的值
       */
      handler: function (lists) {
        const handlerData = {
          columnList: lists,
          outColumnList: this.columnOutData,
          applyExport: this.applyExport,
        };
        this.$emit("selectColumnData", handlerData);
      },
    },
    applyExport: {
      /**
       * applyExport监听处理方法
       * @param {Array} status 监听传入的新的值
       */
      handler: function (status) {
        const handlerData = {
          columnList: this.columnData,
          outColumnList: this.columnOutData,
          applyExport: status,
        };
        this.$emit("selectColumnData", handlerData);
      },
    },
  },
  mounted() {
    this.initQueryData();
  },
  methods: {
    async initQueryData() {
      this.initColumnData = JSON.parse(JSON.stringify(this.propsColumnList));
      const { config_content } = await getDefinedConfig({
        config_key: this.configKey,
      });
      const { columnData, applyExport } = config_content || {};
      // 存在保存的配置信息
      if (columnData) {
        const newData = this.initColumnData.filter(
          (initData) => !columnData.some((item) => item.prop === initData.prop)
        );
        const hsiData = columnData
          .filter((e) =>
            this.initColumnData.some((item) => item.prop === e.prop)
          )
          .map((e) => {
            const find = this.initColumnData.find(
              (item) => e.prop === item.prop
            );
            find.isChecked = e.isChecked;
            return find;
          });
        const allColumnData = [...hsiData, ...newData];
        this.handlerColumnData(allColumnData);
        this.applyExport = applyExport || false;
      }
      // 非穿梭模式
      if (!this.transfer) {
        this.mainWidth = "300px";
      } else {
        this.mainWidth = "600px";
      }
    },
    /**
     * 取消还原数据
     */
    reStoreData() {
      this.showColumnBox = false;
      getDefinedConfig({ config_key: this.configKey }).then(
        ({ config_content }) => {
          const { columnData, applyExport } = config_content || {};
          // 存在保存的配置信息
          if (columnData) {
            this.handlerColumnData(columnData);
            this.applyExport = applyExport || false;
          } else {
            this.handlerColumnData(this.initColumnData);
            this.applyExport = true;
          }
        }
      );
    },
    /**
     * 处理数据
     */
    handlerColumnData(data) {
      // 全拷贝传入的数据
      const cloneList = JSON.parse(JSON.stringify(data));
      this.columnData = cloneList.filter((v) => v.isChecked);
      this.columnOutData = cloneList.filter((v) => !v.isChecked);
      this.checkedColIn = this.columnData.map((row) => {
        return row.prop;
      });
      // 判断是否全选完了
      if (this.columnData.length === this.propsColumnList.length) {
        this.checkAll = true;
      } else {
        this.checkAll = false;
      }
      // 同步已选
      this.oldCheckedColIn = JSON.parse(JSON.stringify(this.checkedColIn));
    },
    /**
     * 全选
     */
    handleCheckAllChange(status) {
      // 已经选择
      if (status) {
        this.columnData = [...this.columnData, ...this.columnOutData];
        this.columnData.forEach((item) => {
          item.isChecked = true;
        });
        this.columnOutData = [];
        this.checkedColIn = this.columnData.map((row) => {
          return row.prop;
        });
        // 同步已选
        this.oldCheckedColIn = JSON.parse(JSON.stringify(this.checkedColIn));
      } else {
        const disabledItems = [...this.columnData].filter(
          (row) => row.disabled === true
        );
        this.checkedColIn = disabledItems.map((row) => {
          return row.prop;
        });
        // 同步已选
        this.oldCheckedColIn = JSON.parse(JSON.stringify(this.checkedColIn));
        this.columnOutData = [...this.columnData].filter(
          (row) => row.disabled !== true
        );
        this.columnOutData.forEach((v) => {
          v.isChecked = false;
        });
        this.columnData = disabledItems;
      }
    },
    /**
     * 取消选择
     */
    handleCheckedColsChange(val) {
      // 判断数据
      if (val) {
        const closeData = this.oldCheckedColIn.filter(
          (oldProp) => !val.some((prop) => prop === oldProp)
        );
        for (let i = 0; i < this.columnData.length; i++) {
          const item = this.columnData[i];
          // 查找数据
          if (item.prop === closeData[0]) {
            item.isChecked = false;
            // 从已选择list中删除该item
            this.columnData.splice(i, 1);
            this.oldCheckedColIn = val;
            // 把该item添加到未选择list中
            this.columnOutData.push(item);
            this.checkAll = false;
            return;
          }
        }
      }
      // return setDefined
    },

    /**
     * 选择
     */
    outHandleCheckedColsChange(val) {
      // 判断数据
      if (val) {
        const checkedItem = val[0];
        for (let i = 0; i < this.columnOutData.length; i++) {
          const item = this.columnOutData[i];
          // 查找数据
          if (item.prop === checkedItem) {
            item.isChecked = true;
            // 从未选择list中删除该item
            this.columnOutData.splice(i, 1);
            // 把该item添加到已选择list中
            this.columnData.push(item);
            // 选中该item
            this.checkedColIn.push(item.prop);
            // 同步已选
            this.oldCheckedColIn = JSON.parse(
              JSON.stringify(this.checkedColIn)
            );
            // 清空未选中list model
            this.checkedColOut = [];

            // 判断是否全选完了
            if (this.columnData.length === this.propsColumnList.length) {
              this.checkAll = true;
            }
            return;
          }
        }
      }
    },
    /**
     * 开始拖动
     */
    dragstart(index) {
      this.dragIndex = index;
    },
    /**
     * 拖动操作
     */
    dragenter(e, index, type) {
      e.preventDefault();
      // 避免源对象触发自身的dragenter事件
      // 已选
      if (type === 1) {
        // 判断是否是当前索引
        if (this.dragIndex !== index) {
          const source = this.columnData[this.dragIndex];
          this.columnData.splice(this.dragIndex, 1);
          this.columnData.splice(index, 0, source);
          // 排序变化后目标对象的索引变成源对象的索引
          this.dragIndex = index;
        }
      } else {
        // 判断是否是当前索引
        if (this.dragIndex !== index) {
          const source = this.columnOutData[this.dragIndex];
          this.columnOutData.splice(this.dragIndex, 1);
          this.columnOutData.splice(index, 0, source);
          // 排序变化后目标对象的索引变成源对象的索引
          this.dragIndex = index;
        }
      }
    },
    /**
     * 拖动结束
     */
    dragover(e) {
      e.preventDefault();
    },
    /**
     * 同步数据
     */
    asyncData() {
      const asyncRequest = {
        config_content: {
          columnData: [...this.columnData, ...this.columnOutData],
          applyExport: this.applyExport,
        },
        config_key: this.configKey,
      };
      setDefinedConfig(asyncRequest).then(() => {
        this.showColumnBox = false;
        const handlerData = {
          columnList: this.columnData,
          outColumnList: this.columnOutData,
          applyExport: this.applyExport,
        };
        this.$emit("selectColumnData", handlerData);
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.column-list {
  overflow: hidden;
  height: 300px;
}

.transfer-box {
  display: flex;
  flex-direction: row;
}

.column-flex {
  flex: 1;
  border: 1px solid #e5e6ebff;
  border-radius: 4px;
}

.list-title {
  height: 36px;
  padding: 0 16px;
  background: #f7f8faff;
  font-weight: bold;
  line-height: 36px;
}

.check-num {
  float: right;
}

.check-items-list {
  height: 248px;
  box-sizing: border-box;
  padding: 10px;
  overflow-y: auto;
}

.column-flex:first-child {
  margin-right: 20px;
}

.list-item {
  padding: 5px 0 5px 20px;
  background: url("../../assets/images/drawicon.svg") no-repeat 0 50%;
  background-size: 16px 16px;
}

.mt10 {
  display: inline-block;
  margin-top: 5px;
  color: #0d6eff;
}

.column_ctrl-box {
  padding-top: 10px;
  text-align: center;
}

.ctrl-box-apply {
  padding: 15px 0;
}

.column_ctrl-tip {
  display: flex;
  padding: 9px 16px;
  margin-top: 10px;
  background: #e8f3ffff;
  border-radius: 2px;
  text-align: left;
}

.ctrl-tip-txt {
  padding-left: 10px;
  color: #1d2129ff;
  font-size: 14px;
  line-height: 22px;
}

.ctrl_tip {
  margin: 0 auto;
  font-weight: 700;
}
</style>
