<template>
  <div class="container">
    <el-tabs v-if="$SYS_ID === '2' || $SYS_ID === '1'" v-model="form.cust_type" class="filter-tabs">
      <el-tab-pane label="企业商户" name="1"></el-tab-pane>
      <el-tab-pane label="个人商户" name="2"></el-tab-pane>
    </el-tabs>
    <el-form
      ref="form"
      class="table-filter"
      :rules="rules"
      :model="form"
      size="small"
      label-width="100px"
      label-position="top"
    >
      <el-row>
        <template v-if="$SYS_ID === '2' || $SYS_ID === '1'">
          <el-col
            v-if="$SYS_ID === '2' && showProdSelect"
            class="el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
          >
            <el-form-item label="产品" prop="mer_huifu_id">
              <el-select v-model="form.product_id" placeholder="请选择产品">
                <el-option
                  v-for="(item, index) in products"
                  :key="index"
                  :label="item.product_name"
                  :value="item.product_id"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col class="el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6">
            <el-form-item label="商户名称" prop="mer_name">
              <el-input v-model="form.mer_name" type="text" placeholder="请输入商户名称" clearable></el-input>
            </el-form-item>
          </el-col>
          <el-col class="el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6">
            <el-form-item prop="mer_huifu_id" class="custom-form-item">
              <div slot="label" class="form-item-label">
                <span>商户号</span>
                <el-checkbox v-model="form.subMerchantFlag" true-label="Y" false-label="N">包含下级</el-checkbox>
              </div>
              <el-input v-model="form.mer_huifu_id" type="text" placeholder="请输入商户号" clearable />
            </el-form-item>
          </el-col>
          <el-col class="el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6">
            <el-form-item prop="agent_id" class="custom-form-item">
              <div slot="label" class="form-item-label">
                <span>所属代理商</span>
                <el-checkbox v-model="form.is_curr_level">包含下级</el-checkbox>
              </div>
              <el-select v-model="form.agent_id" placeholder="请选择所属代理商" clearable>
                <el-option-group v-for="group in agent_options" :key="group.label" :label="group.label">
                  <el-option
                    v-for="item in group.options"
                    :key="item.huifu_id"
                    :label="item.mer_full_name"
                    :value="item.huifu_id"
                  >
                  </el-option>
                </el-option-group>
              </el-select>
            </el-form-item>
          </el-col>
        </template>
        <el-col v-if="$SYS_ID === '4'" class="el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6">
          <el-form-item>
            <QueryMerchantInfo
              ref="merchantInfoRef"
              v-model="form.merchantInfo"
              :show-include="true"
              ignore-self-flag="Y"
            />
          </el-form-item>
        </el-col>
        <el-col class="el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6">
          <el-form-item label="开户日期" prop="date_range">
            <el-date-picker
              v-model="form.date_range"
              type="daterange"
              value-format="yyyy-MM-dd"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              range-separator="-"
              clearable
              :style="{ width: '100%' }"
            ></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col class="el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6">
          <el-form-item class="el-select1642496908126" label="AT实名认证状态">
            <el-select v-model="at_state" placeholder="请选择AT实名认证状态" clearable :style="{ width: '100%' }">
              <el-option v-for="(item, index) in at_states" :key="index" :label="item.desc" :value="item.code" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col
          v-if="$SYS_ID === '2' || $SYS_ID === '1'"
          class="el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
        >
          <el-form-item label="外部商户号" prop="extMerId">
            <el-input v-model="form.extMerId" type="text" placeholder="请输入外部商户号" clearable />
          </el-form-item>
        </el-col>
        <el-col
          v-if="$SYS_ID === '2' || $SYS_ID === '1'"
          class="el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
        >
          <el-form-item label="商户简称" prop="merShortName">
            <el-input v-model="form.merShortName" type="text" placeholder="请输入商户简称" clearable />
          </el-form-item>
        </el-col>
      </el-row>
      <div class="divider"></div>
      <el-row>
        <el-col class="el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6">
          <el-form-item label="商户状态">
            <el-select v-model="form.state" placeholder="请选择商户状态" clearable>
              <el-option
                v-for="(mer_state, index) in mer_states"
                :key="index"
                :label="mer_state.desc"
                :value="mer_state.code"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col
          v-if="($SYS_ID === '2' || $SYS_ID === '1') && form.cust_type === '1'"
          class="el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
        >
          <el-form-item label="是否理财pos" prop="is_large_amt_trans">
            <el-select
              v-model="form.is_large_amt_trans"
              :disabled="diabledLarge"
              placeholder="请选择是否理财pos"
              clearable
            >
              <el-option label="是" value="Y" />
              <el-option label="否" value="N" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col
          v-if="$SYS_ID === '2' || $SYS_ID === '1'"
          class="el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
        >
          <el-form-item label="商户身份" prop="merIdentify" size="small">
            <el-select v-model="form.merIdentify" placeholder="请选择" :clearable="true" size="small">
              <el-option-group v-for="group in merconIdOptions" :key="group.label" :label="group.label">
                <el-option v-for="item in group.options" :key="item.value" :label="item.label" :value="item.value">
                  <span style="float: left">{{ item.label }}</span>
                  <span style="color: #8492a6; float: right; font-size: 12px">{{ item.desc }}</span>
                </el-option>
              </el-option-group>
            </el-select>
          </el-form-item>
        </el-col>

        <el-col class="el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6">
          <el-form-item label="商户层级" prop="merlevel" size="small">
            <el-select v-model="form.merlevel" placeholder="请选择" :clearable="true" size="small">
              <template v-for="e in MERCHANT_LEVEL.values">
                <el-option
                  v-if="['L0', 'L1', 'L2', 'L3', 'L4'].includes(e.key)"
                  :key="e.key"
                  :value="e.key"
                  :label="e.text"
                ></el-option>
              </template>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col class="el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6">
          <el-form-item size="small">
            <el-button type="default" @click="resetSearchForm"> 重置</el-button>
            <el-button type="primary" @click="onSubmit"> 查询</el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div class="table-box">
      <div class="table-title">
        <div>商户列表</div>
        <div class="col-auto">
          <!-- 商户入驻按钮 -->
          <div class="btn-wrap">
            <!-- 商户控台导出按钮，接口来不及做，先隐藏 -->
            <!-- <el-dropdown v-if="$SYS_ID === '4'">
              <el-button type="primary">
                导出<i class="el-icon-arrow-down el-icon--right"></i>
              </el-button>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item>
                  <el-button
                    :loading="downQrcoded"
                    size="small"
                    type="text"
                    @click="downLoadQrcode"
                  >
                    实名二维码导出
                  </el-button>
                </el-dropdown-item>
                <el-dropdown-item>
                  <el-button
                    :loading="downQrcoded"
                    size="small"
                    type="text"
                    @click="downLoadBalance"
                  >
                    账户余额导出
                  </el-button>
                </el-dropdown-item>
                <el-dropdown-item>
                  <el-button
                    :loading="downQrcoded"
                    size="small"
                    type="text"
                    @click="showDownloadDatePicker = true"
                  >
                    账务流水导出
                  </el-button>
                </el-dropdown-item>
                <el-dropdown-item>
                  <el-button
                    :loading="downQrcoded"
                    size="small"
                    type="text"
                    @click="showAcctDateDialog"
                  >
                    日终余额导出
                  </el-button>
                </el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown> -->
            <!-- <template v-if="$SYS_ID === '2' || $SYS_ID === '1'">
              <el-button
                :loading="downQrcoded"
                size="small"
                @click="downLoadQrcode"
              >
                实名二维码导出
              </el-button>
              <el-button size="small" @click="downLoadShow"> 导出</el-button>
            </template> -->
            <!-- <el-button type="primary" size="small" @click="merApply()"> 商户入驻 </el-button> -->
            <div v-if="showLayer" class="layer">
              <div class="lay-item" @click="routeToForm('create')">
                <span>普通商户</span>
              </div>
              <div v-if="allowLargeAmtTransFlag" class="lay-item" @click="routeToFormBigAmount('create')">
                <span>理财pos商户</span>
              </div>
              <div v-if="allowMerOpenXsFlag" class="lay-item" @click="routeToFormBank('create')">
                <span>银行模式商户</span>
              </div>
              <div class="lay-item" @click="createSelfMer('create')">
                <span>商户预设</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <el-table
        v-loading="loading"
        highlight-current-row
        :fit="true"
        :header-cell-style="{
          backgroundColor: '#F7F8FA',
          color: '#1D2129',
          fontWeight: 400,
        }"
        :data="table_data"
      >
        <el-table-column type="index" width="50" label="序号"></el-table-column>
        <div v-for="(item, index) in tableColumn" :key="index">
          <el-table-column
            v-if="item.prop !== 'after_audit_status'"
            :key="index"
            :prop="item.prop"
            :label="item.label"
            :width="item.width"
            :sortable="item.sortable"
            :fixed="item.fixed"
            :formatter="item.formatter"
          >
          </el-table-column>
          <el-table-column
            v-else
            :key="index + item.prop"
            prop="after_audit_status"
            show-overflow-tooltip
            label="资料后审状态"
            min-width="140"
          >
            <template slot-scope="{ row }">
              <span style="margin-right: 4px">{{ row | formatAudit }}</span>
              <el-tooltip
                v-if="row.after_audit_status === 'N'"
                class="item"
                effect="dark"
                :content="`商户将于${row.close_mer_time}关闭，请在【商户信息】列表操作中，【资料补充】入口补充资料`"
                placement="top-start"
              >
                <i class="el-icon-question" />
              </el-tooltip>
            </template>
          </el-table-column>
        </div>
        <el-table-column
          :formatter="formatDatetime"
          prop="regDate"
          show-overflow-tooltip
          label="开户时间"
          min-width="150"
        />
        <el-table-column
          :formatter="formatChnllevel"
          prop="chnllevel"
          show-overflow-tooltip
          label="直属渠道商层级"
          width="150"
        />
        <el-table-column :formatter="formateState" fixed="right" prop="status" label="商户状态" min-width="110" />
        <el-table-column fixed="right" prop="status" label="银行卡支付" min-width="110">
          <template slot-scope="{ row }">
            <template v-if="checkATUBState(row, 'posPayStatus') === 0">
              <span class="loading-state">--</span>
            </template>
            <template v-else-if="checkATUBState(row, 'posPayStatus') === 1">
              <span>初始</span>
            </template>
            <template v-else-if="checkATUBState(row, 'posPayStatus') === 4">
              <span>处理中</span>
            </template>
            <template v-else-if="checkATUBState(row, 'posPayStatus') === 2">
              <span class="success_state">开通成功</span>
            </template>
            <template v-else-if="checkATUBState(row, 'posPayStatus') === 3">
              <el-tooltip class="tooltip-class" placement="top">
                <div slot="content" class="tooltip_txt">
                  {{ row.posPayRespDesc }}
                </div>
                <span class="fail_state">开通失败</span>
              </el-tooltip>
            </template>
            <template v-else>
              <span>未开通</span>
            </template>
          </template>
        </el-table-column>
        <el-table-column fixed="right" prop="status" label="银联二维码" min-width="110">
          <template slot-scope="{ row }">
            <template v-if="checkATUBState(row, 'unionPayStatus') === 0">
              <span class="loading-state">--</span>
            </template>
            <template v-else-if="checkATUBState(row, 'unionPayStatus') === 1">
              <span>初始</span>
            </template>
            <template v-else-if="checkATUBState(row, 'unionPayStatus') === 4">
              <span>处理中</span>
            </template>
            <template v-else-if="checkATUBState(row, 'unionPayStatus') === 2">
              <span class="success_state">开通成功</span>
            </template>
            <template v-else-if="checkATUBState(row, 'unionPayStatus') === 3">
              <el-tooltip class="tooltip-class" placement="top">
                <div slot="content" class="tooltip_txt">
                  {{ row.unionPayRespDesc }}
                </div>
                <span class="fail_state">开通失败</span>
              </el-tooltip>
            </template>
            <template v-else>
              <span>未开通</span>
            </template>
          </template>
        </el-table-column>
        <el-table-column fixed="right" prop="status" label="微信支付" min-width="110">
          <template slot-scope="{ row }">
            <template v-if="checkATUBState(row, 'wechatPayStatus') === 0">
              <span class="loading-state">--</span>
            </template>
            <template v-else-if="checkATUBState(row, 'wechatPayStatus') === 1">
              <span>初始</span>
            </template>
            <template v-else-if="checkATUBState(row, 'wechatPayStatus') === 4">
              <span>处理中</span>
            </template>
            <template v-else-if="checkATUBState(row, 'wechatPayStatus') === 2">
              <span class="success_state">开通成功</span>
            </template>
            <template v-else-if="checkATUBState(row, 'wechatPayStatus') === 3">
              <el-tooltip class="tooltip-class" placement="top">
                <div slot="content" class="tooltip_txt">
                  {{ row.wechatPayRespDesc }}
                </div>
                <span class="fail_state">开通失败</span>
              </el-tooltip>
            </template>
            <template v-else>
              <span>未开通</span>
            </template>
          </template>
        </el-table-column>
        <el-table-column fixed="right" prop="status" label="支付宝支付" min-width="110">
          <template slot-scope="{ row }">
            <template v-if="checkATUBState(row, 'alipayStatus') === 0">
              <span class="loading-state">--</span>
            </template>
            <template v-else-if="checkATUBState(row, 'alipayStatus') === 1">
              <span>初始</span>
            </template>
            <template v-else-if="checkATUBState(row, 'alipayStatus') === 4">
              <span>处理中</span>
            </template>
            <template v-else-if="checkATUBState(row, 'alipayStatus') === 2">
              <span class="success_state">开通成功</span>
            </template>
            <template v-else-if="checkATUBState(row, 'alipayStatus') === 3">
              <el-tooltip class="tooltip-class" placement="top">
                <div slot="content" class="tooltip_txt">
                  {{ row.alipayRespDesc }}
                </div>
                <span class="fail_state">开通失败</span>
              </el-tooltip>
            </template>
            <template v-else>
              <span>未开通</span>
            </template>
          </template>
        </el-table-column>
        <el-table-column fixed="right" label="" width="150">
          <template slot="header">
            <span>AT实名状态</span>
            <el-tooltip class="tooltip-class" placement="top">
              <div slot="content" class="tooltip_txt">
                <p>A:支付宝</p>
                <p>T：微信</p>
                只展示默认通道的认证状态，更多通道状态请至支付功能管理页面查看详情。
                如遇列表认证状态未自动更新，可以通过查看详情页更新状态。
              </div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
          </template>
          <div slot-scope="{ row }" class="operate">
            <p @click="changeAtState(row, 0)">
              微信：<span :class="['state_txt', row.wxRealNameAuthStat === '1' ? 'stated_class' : 'state_class']">{{
                row.wxRealNameAuthStat === '1' ? '已认证' : '未认证'
              }}</span>
            </p>
            <p @click="changeAtState(row, 1)">
              支付宝：<span :class="['state_txt', row.aliRealNameAuthStat === '1' ? 'stated_class' : 'state_class']">{{
                row.aliRealNameAuthStat === '1' ? '已认证' : '未认证'
              }}</span>
            </p>
          </div>
        </el-table-column>
        <el-table-column label="操作" fixed="right" min-width="60" width="150">
          <div slot-scope="{ row }" class="operate">
            <el-button v-if="row.productId" type="text" size="small" @click="queryDetail(row)">查看</el-button>
            <el-button
              v-if="row.productId !== '' && row.isMutliFlag === 'Y'"
              type="text"
              size="mini"
              @click="hrefSupplement(row)"
              >资料后补
            </el-button>
            <el-button v-if="showChannelConfigBtn(row)" type="text" size="mini" @click="showChannelConfig(row)">
              通道配置查看
            </el-button>
            <template v-if="$SYS_ID === '2' || $SYS_ID === '1'">
              <el-button
                v-if="
                  isOpenMerchant &&
                  row.productId !== '' &&
                  isShowProduct(row.productId) &&
                  row.openFlag !== 'Y' &&
                  row.isMutliFlag !== 'Y'
                "
                type="text"
                size="mini"
                @click="openMerchant(row)"
                >开通线上用户
              </el-button>
              <el-button
                v-if="
                  isOpenMerchant &&
                  row.productId !== '' &&
                  isShowProduct(row.productId) &&
                  row.openFlag === 'Y' &&
                  row.isMutliFlag !== 'Y'
                "
                type="text"
                size="mini"
                @click="openMerchant(row)"
                >同步线上用户
              </el-button>
              <el-button
                v-if="
                  isOpenChannel &&
                  row.productId !== '' &&
                  isShowProduct(row.productId) &&
                  row.openFlag === 'Y' &&
                  row.isMutliFlag !== 'Y'
                "
                type="text"
                size="mini"
                @click="openMerchant(row)"
                >同步线上商户
              </el-button>
              <el-button
                v-if="
                  isOpenChannel &&
                  row.productId !== '' &&
                  isShowProduct(row.productId) &&
                  row.openFlag !== 'Y' &&
                  row.isMutliFlag !== 'Y'
                "
                type="text"
                size="mini"
                @click="openMerchant(row)"
              >
                开通线上商户
              </el-button>

              <el-button v-if="false" type="text" size="mini" @click="changeMerStat(row)"> 商户状态切换</el-button>
              <el-button v-if="showAuditEntry(row)" type="text" size="mini" @click="haddleAddInfo(row)">
                资料补充
              </el-button>
              <el-button type="text" size="small" @click="handelMerStatus(row)"> {{ operateStatus(row) }}</el-button>
            </template>
            <el-button v-if="row.status !== '6'" type="text" size="mini" @click="jumpToAcctInfoListPage(row)">
              账户信息
            </el-button>
            <el-button v-if="row.status === '7' && $SYS_ID === '2'" type="text" size="mini" @click="replyClick(row)">
              复开
            </el-button>
          </div>
        </el-table-column>
      </el-table>
      <el-pagination
        :total="pagination_data.total_count"
        :page-size.sync="pagination_data.page_size"
        layout="total,prev, pager, next,sizes"
        :current-page.sync="pagination_data.page_num"
        @size-change="handleSizeChange"
        @current-change="handlePageNum"
      />
    </div>

    <el-dialog title="商户状态切换" :visible.sync="changeMerStatVisible" @close="closeDialog">
      <div>
        <el-form ref="changeStatForm" :model="changeStatForm" label-width="80px" class="changeStatusForm">
          <el-form-item label="商户状态" class="busi-form-item">
            <el-select v-model="changeStatForm.modify_stat" placeholder="请选择商户状态">
              <el-option label="开通" value="4" />
              <el-option label="冻结出金" value="5" />
              <el-option label="关闭" value="6" />
              <el-option label="冻结入金" value="7" />
            </el-select>
          </el-form-item>
          <el-form-item label="变更原因" class="busi-form-item">
            <el-input v-model="changeStatForm.upd_status_reason" type="textarea"></el-input>
          </el-form-item>
          <el-form-item label="上传附件" class="busi-form-item">
            <file-upload ref="changeStatUpload" v-model="changeStatForm.file_list" :upload-flag="true"></file-upload>
          </el-form-item>
          <el-form-item class="busi-form-item">
            <el-button type="primary" @click="callChangeMerStat">确定</el-button>
            <el-button @click="closeDialog">取消</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-dialog>

    <el-dialog title="通道查询" :visible.sync="isShowChannelConfig" destroy-on-close center width="600px">
      <div v-if="merchantConfigList.length === 0">
        <el-divider content-position="center">没有查询到任何符合条件的结果</el-divider>
      </div>
      <div v-else>
        <el-table :data="merchantConfigList" style="text-align: center">
          <el-table-column prop="pay_way" :formatter="pay_way_state" show-overflow-tooltip label="支付方式" />
          <el-table-column
            prop="def_busi_type"
            :formatter="def_busi_type_state"
            show-overflow-tooltip
            label="当前通道"
          />
        </el-table>
      </div>
    </el-dialog>

    <el-dialog title="商户信息导出" :visible.sync="downLoadVisible" width="600px" @close="closeDialogDownLoad">
      <div>
        <el-form ref="downLoadForm" :rules="downLoadFormRules" label-width="140px" class="changeStatusForm">
          <el-form-item v-if="controlFlags.allowMerViewFullInfoFlag === 'Y'" label="查看商户完整信息:">
            <el-checkbox v-model="downLoadForm.is_decrypt" true-label="Y" false-label="N"></el-checkbox>
          </el-form-item>
          <el-form-item v-show="downLoadForm.is_decrypt === 'Y'" label="手机号:">
            <span class="val-class">{{ downLoadForm.phone }}</span>
            <el-button
              v-show="downLoadForm.phone !== ''"
              plain
              size="small"
              :disabled="isDisabled"
              style="margin-left: 10px"
              @click="downLoadSendMsg"
            >
              {{ buttonName }}
              <i class="el-icon-s-promotion el-icon--right" />
            </el-button>
          </el-form-item>
          <el-form-item v-show="downLoadForm.is_decrypt === 'Y'" label="手机验证码:" prop="cust_type">
            <el-input v-model="downLoadForm.verify" placeholder="请输入手机验证码" />
          </el-form-item>
          <p style="margin-left: 11px">下载商户会生成excel文件，请到下载中心下载！</p>
          <p v-if="controlFlags.allowMerViewFullInfoFlag === 'Y'" style="margin-left: 11px; color: red">
            勾选展示完整信息，经过验证，满足要求的信息，会展示完整结算卡号。
          </p>
        </el-form>
        <div slot="footer" class="dialog-footer" style="margin-top: 50px; text-align: center">
          <el-button type="primary" @click="downLoadSubmit">确定</el-button>
          <el-button @click="closeDialogDownLoad">取消</el-button>
        </div>
      </div>
    </el-dialog>

    <!-- <update-info-dialog
      :visible.sync="showUpdateInfoDialog"
      :mer-info="currentMerRow"
      @submit="updateInfoSuccess"
    ></update-info-dialog> -->

    <!-- 商户状态开启、关闭 弹窗 -->
    <update-mer-status :visible.sync="updateMerStatusVisible" :mer-info="currentMerRow" @dialogSubmit="onSubmit" />

    <el-dialog title="请选择导出数据的时间范围" :visible.sync="showDownloadDatePicker" width="600px">
      <div>
        <el-tabs v-model="tabsActiveName">
          <el-tab-pane label="当日数据" name="1">
            <el-date-picker
              v-model="downloadNowDateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              size="small"
              disabled
            >
            </el-date-picker>
          </el-tab-pane>
          <el-tab-pane label="历史数据" name="2">
            <el-date-picker
              ref="downloadDatePickerRef"
              v-model="downloadDateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              size="small"
              :clearable="false"
              :picker-options="downloadPickerOption"
            />
          </el-tab-pane>
        </el-tabs>
        <div slot="footer" class="dialog-footer" style="margin-top: 20px">
          <el-button
            type="primary"
            size="small"
            :disabled="downLoadAcctDisabled"
            :loading="downQrcoded"
            @click="downLoadAcctSubmit"
          >
            确定
          </el-button>
        </div>
      </div>
    </el-dialog>

    <el-dialog title="请选择导出数据的日期" :visible.sync="showDayEndBalanceDialog" width="600px">
      <div>
        <el-date-picker
          ref="downloadDatePickerRef"
          v-model="acct_date"
          type="date"
          size="small"
          :clearable="true"
          :picker-options="pickerOptions"
        />
        <div slot="footer" class="dialog-footer" style="margin-top: 20px">
          <el-button
            type="primary"
            size="small"
            :disabled="!acct_date"
            :loading="downQrcoded"
            @click="downloadDayEndBalance"
          >
            确定
          </el-button>
        </div>
      </div>
    </el-dialog>

    <el-dialog title="复开申请" :visible.sync="reOpenDialogVisible" width="50%">
      <div>
        <el-form ref="replyFormRef" :model="replyForm" :rules="replyFormRules">
          <normal-form-item
            v-if="form.cust_type === '1'"
            label="手持营业执照"
            :rules="{
              required: true,
              message: '请上传手持营业执照',
              trigger: 'change',
            }"
            prop="businessLicense"
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
            style="width: 200px"
          >
            <normal-upload
              v-model="replyForm.businessLicense"
              :bg-img="require('../../src/assets/ico/default-license.svg')"
              :need-compress-flag="true"
            />
            <el-input v-show="false" v-model="replyForm.businessLicense" />
          </normal-form-item>
          <normal-form-item
            v-else
            show-tips
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
            label="手持身份证人面像"
            :rules="{
              required: true,
              message: '请上传手持身份证人面像',
              trigger: 'change',
            }"
            prop="idCard"
            style="width: 200px"
          >
            <normal-upload
              v-model="replyForm.idCard"
              :bg-img="require('../../src/assets/ico/default-other-card.svg')"
              :need-compress-flag="true"
            />
            <el-input v-show="false" v-model="replyForm.idCard" />
          </normal-form-item>
          <normal-form-item
            label="商户门头照"
            :rules="{
              required: true,
              message: '请上传商户门头照',
              trigger: 'change',
            }"
            prop="sceneShot"
            tooltip="仅支持JPG,JPEG,PNG图片，图片最大支持10M。超过2M图片系统会自动压缩，请预览图片，如果不够清晰建议上传原图在2M以内的图片。"
            style="width: 200px"
          >
            <normal-upload
              v-model="replyForm.sceneShot"
              :bg-img="require('../../src/assets/ico/default-license.svg')"
              :need-compress-flag="true"
            />
            <el-input v-show="false" v-model="replyForm.sceneShot" />
          </normal-form-item>
          <normal-form-item label="复开说明" prop="resumptionInstructions">
            <el-input
              v-model.trim="replyForm.resumptionInstructions"
              placeholder="示例：
              我司/我名下XX商户/店铺，前期因装修原因未发生交易，现我司恢复经营，从事食品售卖业务，现有收/付款需求，申请复开；XXXX年XX月XX日，XX公司/人；"
              :maxlength="500"
              :minlength="4"
              type="textarea"
              :autosize="{ minRows: 6, maxRows: 8 }"
              show-word-limit
            ></el-input>
          </normal-form-item>
        </el-form>

        <div slot="footer" class="dialog-footer" style="margin-top: 20px; text-align: center">
          <el-button size="small" :loading="downQrcoded" @click="reOpenDialogVisible = false"> 取消 </el-button>
          <el-button type="primary" size="small" :disabled="replyDisabled" @click="submitReply"> 确定 </el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  modOneMerStat,
  transportconfigList,
  merInfoListDown,
  merQrcodeListDown,
  queryATUBStatusListKyc,
  queryMerListKyc,
} from '../../src/api/merchant';
import { acctLogFlowList, acctInfoFlowList, acctHistoryInfoFlowList } from '../../src/api/bffPaAcct/pa-acct';
import { changeRecord } from '../../src/api/bff/merchant';
import { querySubChannelList, queryOpenInf, openMerchant } from '../../src/api/channel';
import { mrSmsSend } from '../../src/api/user';
import UpdateMerStatus from './components/UpdateMerStatus';
import { validRole } from '../../src/utils/role-utils';
// import { getChannelHuifuId, getMerHuifuId ,getUserId} from '../../src/utils/auth.js';

import { formatDateYYYYMMDD, formatDatetime, channelLevel } from '../../src/api/comm';
import QueryMerchantInfo from '../../src/components/QueryMerchantInfo';
import {
  MERCHANT_IDENTITY,
  MERCHANT_LEVEL,
  MERCHANT_LEVEL_LIST,
  MERCHANT_ROLE_TYPE,
} from '../../src/config/enum-map/base-info-enum.js';
import { unionArraysByProperty } from '../../src/utils/comm.js';
import { queryChannelDetail as queryChannelDetailGalv } from '../../src/api/bffcustmng/channel';
import { cloneDeep, defaults } from 'lodash-es';
import moment from 'moment';
const lastThreeDays = {
  text: '最近三天',
  onClick(picker) {
    picker.$emit('pick', [moment().subtract(3, 'days'), moment().subtract(1, 'days')]);
  },
};
const lastOneWeek = {
  text: '最近一周',
  onClick(picker) {
    picker.$emit('pick', [moment().subtract(7, 'days'), moment().subtract(1, 'days')]);
  },
};
const lastOneMonth = {
  text: '最近一月',
  onClick(picker) {
    picker.$emit('pick', [moment().subtract(31, 'days'), moment().subtract(1, 'days')]);
  },
};
export default {
  name: 'HMerchantList',
  components: {
    UpdateMerStatus,
    QueryMerchantInfo,
  },
  filters: {
    /**
     * 格式化显示的后审资料状态
     * @param {object} row table行数据
     * @return {string} 返回显示的后审资料状态
     */
    formatAudit(row) {
      const { after_audit_status } = row;
      const map = {
        Y: '通过',
        N: '待补充资料',
      };
      return map[after_audit_status] || '';
    },
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    return {
      selectDate: '',
      downloadNowDateRange: [moment(), moment()],
      downloadDateRange: [],
      showDownloadDatePicker: false,
      tabsActiveName: '1',
      MERCHANT_LEVEL,
      MERCHANT_IDENTITY,
      MERCHANT_LEVEL_LIST,
      MERCHANT_ROLE_TYPE,
      // 商户身份
      merconIdOptions: [
        {
          label: '单店商户',
          options: [
            {
              value: 'M',
              label: '普通商户',
              desc: '独立经营收款',
            },
          ],
        },
        {
          label: '多店层级',
          options: [
            {
              value: 'M1',
              label: '总部商户',
              desc: '下级商户管理、资金归集',
            },
            {
              value: 'M2',
              label: '下级商户',
              desc: '归属于总部商户',
            },
          ],
        },
      ],
      at_state: '', // 查询at字段值
      atState: true, // at实名认证
      controlFlags: {
        allowMerViewFullInfoFlag: 'N',
      },
      buttonName: '发送短信验证码',
      isDisabled: false,
      time: 60,
      downLoadVisible: false,
      isOpenChannel: false,
      isOpenMerchant: false,
      isShowChannelConfig: false,
      diabledLarge: false,
      merchantConfigList: [],
      productsCheck: [],
      table_index: 1,
      agent_options: [],
      pagination_data: {
        page_size: 10,
        page_num: 1,
        total_count: 0,
      },
      form: {
        cust_type: '1',
        product_id: '',
        mer_huifu_id: '',
        mer_name: '',
        state: '',
        agent_id: '',
        is_large_amt_trans: 'N',
        // enter_type: '',
        date_range: null,
        is_curr_level: true,
        short_name: '',
        merIdentify: '',
        merlevel: '',
        subMerchantFlag: 'Y',
        merchantInfo: {},
        extMerId: '',
        merShortName: '',
        roleType: '',
      },
      downLoadForm: {
        is_decrypt: 'N',
        phone: '',
        verify: '',
      },
      changeStatForm: {
        huifu_id: '',
        product_id: '',
        modify_stat: '',
        upd_status_reason: '',
        file_list: [],
      },
      table_data: [],
      // 1:待发起 2:业务审核中 3:业务开户失败 4:业务开户成功/生效中 5:冻结 6:注销/关闭
      mer_states: [
        {
          code: '4',
          desc: '正常',
        },
        {
          code: '5',
          desc: '冻结出金',
        },
        {
          code: '6',
          desc: '关闭',
        },
        {
          code: '7',
          desc: '冻结入金',
        },
      ],
      at_states: [
        {
          code: '',
          desc: '请选择认证状态',
        },
        {
          code: '2',
          desc: '全部已认证',
        },
        {
          code: '3',
          desc: '支付宝未认证',
        },
        {
          code: '4',
          desc: '微信未认证',
        },
      ],
      changeMerStatVisible: false,
      rules: {
        cust_type: [
          {
            required: true,
            message: '请选择商户属性',
            trigger: 'change',
          },
        ],
        date_range: [
          {
            type: 'array',
            message: '请选择结算起止时间',
            trigger: 'change',
          },
        ],
      },
      downLoadFormRules: {
        verify: [
          {
            required: true,
            message: '请输入手机验证码',
            trigger: 'blur',
          },
        ],
      },
      // 表格数据
      tableColumnData: [
        {
          label: '商户简称',
          prop: 'merShortName',
          width: 160,
        },
        {
          label: '商户号',
          prop: 'huifuId',
          width: 150,
        },
        {
          label: '商户身份',
          prop: 'merIdentify',
          width: 150,
          formatter: MERCHANT_IDENTITY.formatter,
        },
        {
          label: '商户层级',
          prop: 'merLevel',
          width: 150,
          formatter: MERCHANT_LEVEL_LIST.formatter,
        },
        {
          label: '商户注册名称',
          prop: 'merName',
          width: 200,
        },
        {
          label: '产品类型',
          prop: 'productName',
          width: 180,
        },
        {
          label: '资料后审状态',
          prop: 'afterAuditStatus',
          width: 180,
        },
        {
          label: '发展方号',
          prop: 'expandId',
          width: 150,
        },
        {
          label: '直属渠道商号',
          prop: 'belongChannelHuifuId',
          width: 180,
        },
        {
          label: '直属渠道商名称',
          prop: 'belongChannelMerName',
          width: 200,
        },
      ],
      MerTableColumnData: [
        {
          label: '商户简称',
          prop: 'merShortName',
          width: 150,
        },
        {
          label: '商户号',
          prop: 'huifuId',
          width: 150,
        },
        {
          label: '商户层级',
          prop: 'merLevel',
          width: 150,
          formatter: MERCHANT_LEVEL.formatter,
        },
        {
          label: '商户注册名称',
          prop: 'merName',
          width: 200,
        },
        {
          label: '产品类型',
          prop: 'productName',
          width: 180,
        },
        {
          label: '直属渠道商号',
          prop: 'belongChannelHuifuId',
          width: 180,
        },
        {
          label: '直属渠道商名称',
          prop: 'belongChannelMerName',
          width: 200,
        },
      ],
      tableColumn: [],
      showLayer: false,
      currentMerRow: {},
      showUpdateInfoDialog: false,
      // 表格查询loading
      loading: false,
      updateMerStatusVisible: false, //是否显示商户状态修改弹窗
      allowMerOpenXsFlag: true, //是否允许商户开通银行模式
      allowLargeAmtTransFlag: true, //是否允许商户开通大额转账(理财pos)
      downQrcoded: false, // 是否正在导出实名二维码
      // 导出日期选择配置
      downloadPickerOption: {
        onPick: ({ maxDate, minDate }) => {
          this.selectDate = minDate.getTime();
          //
          if (maxDate) {
            this.selectDate = '';
          }
        },
        disabledDate: (time) => {
          let isSelected = false;
          //
          if (this.selectDate !== '') {
            const minTime = moment(this.selectDate).subtract(30, 'days');
            const maxTime = moment(this.selectDate).add(30, 'days');
            isSelected = moment(time).isBefore(minTime) || moment(time).isAfter(maxTime);
          }
          return (
            isSelected ||
            moment(time).isAfter(moment().subtract(1, 'days')) ||
            moment(time).isBefore(moment().subtract(1, 'year'))
          );
        },
        shortcuts: [lastThreeDays, lastOneWeek, lastOneMonth],
      },

      pickerOptions: {
        /**
         * 历史日终余额，可选择日期最大为当前日期前一天，可选日期范围为一年
         * @param {Date} 日期选择器中的日期
         */
        disabledDate(time) {
          const yesterday = moment().subtract(1, 'days');
          const lastYear = moment().subtract(1, 'years');
          return yesterday.isBefore(time, 'day') || lastYear.isAfter(time, 'day');
        },
      },
      acct_date: '',
      showDayEndBalanceDialog: false,
      reOpenDialogVisible: false,
      replyForm: {
        businessLicense: '',
        idCard: '',
        sceneShot: '',
        resumptionInstructions: '',
      },
      replyRowData: {},
      replyDisabled: false,
      replyFormRules: {
        resumptionInstructions: [{ required: true, message: '请输入复开说明', trigger: 'blur' }],
      },
      // products: [{
      //   product_id: "HPP",
      //   product_name: "汇缴费",
      //   product_status: "4"
      // }],
      // channel_huifu_id: getChannelHuifuId(),
      // role_tree: [],
      // mer_huifu_id: getMerHuifuId(),
      // user_id:getUserId(),
      // $SYS_ID: '2',
    };
  },
  computed: {
    products() {
      return this.$hfStore.getters.products;
    },
    mer_huifu_id() {
      return this.$hfStore.getters.mer_huifu_id;
    },
    role_tree() {
      return this.$hfStore.getters.role_tree;
    },
    user_id() {
      return this.$hfStore.getters.user_id;
    },
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },

    downLoadAcctDisabled: function () {
      return this.tabsActiveName === '2' && this.downloadDateRange?.length === 0;
    },
    // eslint-disable-next-line @fone/func-annotation
    showProdSelect: function () {
      return this.$hfStore.getters.products.length > 0;
    },
    // 商户状态：开启、关闭 操作
    operateStatus() {
      /**
       * @param {object} 行数据
       * @return {string} 操作状态
       */
      return (row) => {
        // 只有一级渠道商才有商户开启 关闭权限
        // if (this.channel_level !== '1') {
        //   return '';
        // }
        const { status } = row;
        let desc = '';
        // 关闭状态 判断是否有权限开启
        if (status === '6') {
          const flag = validRole(this.role_tree, 'service:merch:info:open');
          desc = flag ? '开启' : '';
        }
        // 开启状态 判断是否有权限关闭
        else if (status === '4') {
          const flag = validRole(this.role_tree, 'service:merch:info:close');
          desc = flag ? '关闭' : '';
        }
        this.$set(row, 'operateStatus', desc);
        return desc;
      };
    },
    // 通道配置按钮展示
    showChannelConfigBtn() {
      /**
       *通道配置按钮展示
       * @param {Object} row 行数据
       */
      return (row = {}) => {
        // 服务商控台用is_mutli_flag，商户控台用multi_merch_flag
        const { productId, isMutliFlag, multiMerchFlag } = row;
        // 服务商控台
        if (this.$SYS_ID === '2' || this.$SYS_ID === '1') {
          return productId && isMutliFlag !== 'Y';
        }
        return productId && multiMerchFlag !== 'Y';
      };
    },
  },
  watch: {
    'form.cust_type': {
      //切换公司类型刷新列表
      handler() {
        this.onSubmit();
      },
    },
  },
  async created() {
    if (!this.channel_huifu_id) {
      await this.$hfStore.dispatch('user/getUserInfo');
    }
    // 服务商和商户控台表格的props不一致，区分
    this.tableColumn = this.$SYS_ID === '2' || this.$SYS_ID === '1' ? this.tableColumnData : this.MerTableColumnData;
    const customParams = {
      channelHuifuId: this.channel_huifu_id,
    };
    // 运营控台不统计
    if (this.$SYS_ID !== '1') {
      // eslint-disable-next-line no-undef
    }
    // 服务商控台
    if (this.$SYS_ID === '2') {
      querySubChannelList({
        data: JSON.stringify({
          huifu_id: this.channel_huifu_id,
        }),
      }).then((response) => {
        const { result_list = [] } = JSON.parse(response.data);
        // result_list 存在
        if (result_list.length) {
          this.agent_options = channelLevel(result_list);
        }
      });
    }
    // 运营控台不查询
    if (this.$SYS_ID !== '1') {
      this.queryOpenInf();
      this.queryChannelDetail();
      this.queryChannelDetailProduct();
    }
  },
  async mounted() {
    if (!this.channel_huifu_id) {
      await this.$hfStore.dispatch('user/getUserInfo');
    }
    await this.getEntryPermission();
    this.onSubmit();
  },
  async activated() {
    if (!this.channel_huifu_id) {
      await this.$hfStore.dispatch('user/getUserInfo');
    }
    this.onSubmit();
  },
  methods: {
    /**
     * 复开按钮
     * @param {*} row
     * @return {*}
     */
    async replyClick(row) {
      const { data } = await queryMerReplyApplicationSwitch({
        huifuId: row.huifuId,
      });
      // 长期无交易支付冻结的原因才能支持复开
      if (data?.status === '7' && data?.operateReason === '长期无交易支付冻结') {
        this.replyRowData = row;
        this.reOpenDialogVisible = true;
        this.$refs?.replyFormRef?.resetFields();
      } else {
        this.$message.warning('当前商户非支付冻结商户，无需申请复开');
      }
    },
    // 提交
    submitReply() {
      this.$refs.replyFormRef.validate(async (valid) => {
        // 表单交验
        if (valid) {
          try {
            this.replyDisabled = true;
            const { businessLicense, idCard, sceneShot, resumptionInstructions } = this.replyForm;
            const reqData = {};
            const { huifuId, merName } = this.replyRowData;
            reqData.resumptionInstructions = resumptionInstructions;
            reqData.merName = merName;
            reqData.huifuId = huifuId;
            reqData.operatorId = this.user_id;
            reqData.fileList = [];
            // 手持营业执照
            if (businessLicense && this.form.cust_type === '1') {
              reqData.fileList.push({
                fileType: 'F601',
                fileId: businessLicense,
              });
            }
            // 手持身份证人像面
            if (idCard && this.form.cust_type === '2') {
              reqData.fileList.push({ fileType: 'F602', fileId: idCard });
            }
            // 店铺门头照
            if (sceneShot) {
              reqData.fileList.push({ fileType: 'F603', fileId: sceneShot });
            }
            await addMerReplyApplicationInfo(reqData);
            this.$refs?.replyFormRef?.resetFields();
            this.reOpenDialogVisible = false;
            await this.onSubmit();
          } finally {
            this.replyDisabled = false;
          }
        }
      });
    },
    /**
     * 获取导出接口请求参数
     */
    getDownReqData() {
      const getDateRange = this.getDateRange(this);
      const requestData = {};
      // 判断at实名认证状态
      switch (this.at_state) {
        case '':
          requestData.ali_real_name_auth_stat = '';
          requestData.wx_real_name_auth_stat = '';
          break;
        case '1':
          requestData.ali_real_name_auth_stat = '0';
          requestData.wx_real_name_auth_stat = '0';
          break;
        case '2':
          requestData.ali_real_name_auth_stat = '1';
          requestData.wx_real_name_auth_stat = '1';
          break;
        case '3':
          requestData.ali_real_name_auth_stat = '0';
          requestData.wx_real_name_auth_stat = '';
          break;
        case '4':
          requestData.wx_real_name_auth_stat = '0';
          requestData.ali_real_name_auth_stat = '';
          break;
        default:
      }
      const reqData = {
        cust_type: this.form.cust_type,
        agent_id: this.form.agent_id === '' ? this.channel_huifu_id : this.form.agent_id,
        product_id: this.form.product_id,
        huifu_id: this.form.mer_huifu_id,
        mer_name: this.form.mer_name,
        status: this.form.state,
        is_curr_level: this.form.is_curr_level ? 'N' : 'Y',
        is_large_amt_trans: this.form.is_large_amt_trans,
        ext_mer_id: this.form.extMerId,
        reg_begin_date: getDateRange.length === 0 ? '' : getDateRange[0],
        reg_end_date: getDateRange.length === 0 ? '' : getDateRange[1],
        page_size: this.pagination_data.page_size,
        page_num: this.pagination_data.page_num,
        sub_channel_flag: 'N',
        mer_identify: this.form.merIdentify, // 商户身份
        mer_level: this.form.merlevel, // 商户层级
        role_type: this.form.roleType,
        sub_merchant_flag: this.form.subMerchantFlag,
        ...requestData,
      };
      // 商户控台
      if (this.$SYS_ID === '4') {
        const { includeSub, type, value } = this.form.merchantInfo;
        // 商户号
        if (type === 1) {
          reqData.huifu_id = value;
        } else {
          reqData.mer_name = value;
        }
        reqData.sub_merchant_flag = includeSub;
        reqData.include_self_flag = 'N';
        reqData.cust_type = '';
      }
      return reqData;
    },
    /**
     * 修改At状态
     */
    changeAtState(row, type) {
      let atState = true;
      // 微信
      if (type === 0) {
        // 微信是否认证
        if (row.wxRealNameAuthStat === '1') {
          atState = false;
        }
      }

      // 支付宝
      if (type === 1) {
        // 微信是否认证
        if (row.aliRealNameAuthStat === '1') {
          atState = false;
        }
      }
      // 判断是否未认证
      if (atState) {
        const { huifuId, productId, isLargeAmtTrans, expandId, belongChannelHuifuId } = row;
        const param = {
          huifu_id: huifuId,
          product_id: productId,
          is_large_amt_trans: isLargeAmtTrans,
          // expand_id 发展方id字段可能为空，若为空则使用belong_channel_huifu_id 所属渠道商号
          expand_id: expandId || belongChannelHuifuId,
          // 微信:0,支付宝:1
          type,
        };
        this.$emit('atStateClick', param);
        // let pathUrl = '/service/merch/paymentConf';
        // // 商户
        // if (this.$SYS_ID === '4' || this.$SYS_ID === '1') {
        //   pathUrl = '/member/merch/paymentConf';
        // }
        // // 运营控台

        // this.$mainRouter.push({
        //   path: pathUrl,
        //   query: { query: encodeURIComponent(JSON.stringify(param)) },
        // });
      }
    },
    // 重制搜索条件
    resetSearchForm() {
      this.form = {
        cust_type: '',
        product_id: '',
        mer_huifu_id: '',
        mer_name: '',
        state: '',
        agent_id: '',
        is_large_amt_trans: 'N',
        // enter_type: '',
        date_range: null,
        is_curr_level: true,
        short_name: '',
        extMerId: '',
        merShortName: '',
      };
      this.$refs.merchantInfoRef?.reset();
    },
    // eslint-disable-next-line @fone/func-annotation
    handleClick() {
      this.pagination_data.page_size = 10;
      this.pagination_data.page_num = 1;
      this.table_data = [];
      this.pagination_data.total_count = 0;
      // 个人商户
      if (this.form.cust_type === '2') {
        this.form.is_large_amt_trans = 'N';
        this.form.short_name = '';
      }
    },
    // eslint-disable-next-line @fone/func-annotation
    downLoadSendMsg() {
      this.isDisabled = true;
      const interval = setInterval(() => {
        // 60s内
        if (this.time > 0 && this.time <= 60) {
          this.buttonName = '（' + this.time + '秒）后重新发送短信验证码';
          --this.time;
        } else {
          this.buttonName = '重新发送短信验证码';
          this.time = 60;
          this.isDisabled = false;
          window.clearInterval(interval);
        }
      }, 1000);
      mrSmsSend({
        phone: this.downLoadForm.phone,
      }).then(() => {
        this.$message({
          type: 'success',
          message: '发送成功',
        });
      });
    },
    // eslint-disable-next-line @fone/func-annotation
    queryChannelDetailProduct() {
      // 存在产品列表
      if (this.products?.length) {
        for (const item of this.products) {
          queryChannelDetailGalv({
            huifuId: this.channel_huifu_id,
            productId: item.product_id,
          }).then((response) => {
            const newdata = response.data;
            if (newdata.allowMerViewFullInfoFlag === 'Y') {
              this.controlFlags.allowMerViewFullInfoFlag = 'Y';
            }
          });
        }
      }
    },

    // eslint-disable-next-line @fone/func-annotation
    queryChannelDetail() {
      queryChannelDetailGalv({
        huifuId: this.channel_huifu_id,
      }).then((response) => {
        const newdata = response.data;
        // 企业商户
        if (newdata.custType === '1') {
          this.downLoadForm.phone = newdata.channelEntInfo.contactMobileNoCipher;
        }
        // 个人商户
        else if (newdata.custType === '2') {
          this.downLoadForm.phone = newdata.channelIndvInfo.mobileNoCipher;
        }
      });
    },
    // eslint-disable-next-line @fone/func-annotation
    downLoadShow() {
      this.downLoadVisible = true;
    },
    /**
     * 批量导出实名二维码
     */
    downLoadQrcode() {
      this.$refs.form.validate((valid) => {
        // 校验成功
        if (valid) {
          this.pagination_data.page_num = 1;
          const confirmTxt = '下载商户实名二维码会生成压缩文件包，请至下载中心进行下载～';
          this.$confirm(confirmTxt, '商户实名二维码导出', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
          }).then(() => {
            this.downQrcoded = true;
            const reqData = this.getDownReqData();
            merQrcodeListDown({
              ...reqData,
            })
              .then((res) => {
                this.downQrcoded = false;
                this.$notify({
                  title: '提示',
                  message: '文件生成中，前往下载中心下载，令牌:' + res.token_no,
                  duration: 0,
                });
              })
              .catch(() => {
                this.downQrcoded = false;
              });
          });
        }
      });
    },
    // 导出余额
    async downLoadBalance() {
      try {
        this.downQrcoded = true;
        const reqData = this.getDownReqData();
        reqData.mer_huifu_id = this.mer_huifu_id;
        reqData.channel_id = this.channel_huifu_id;
        reqData.user_id = this.user_id;
        const { data } = await acctInfoFlowList({ ...reqData });
        this.$notify({
          title: '提示',
          message: '文件生成中，前往下载中心下载，令牌:' + data.token_no,
          duration: 0,
        });
      } finally {
        this.downQrcoded = false;
      }
    },
    // 导出账务流水
    async downLoadAcctSubmit() {
      try {
        this.downQrcoded = true;
        const reqData = this.getDownReqData();
        reqData.mer_huifu_id = this.mer_huifu_id;
        reqData.channel_id = this.channel_huifu_id;
        reqData.user_id = this.user_id;
        let endDate, startDate;
        // 当日
        if (this.tabsActiveName === '1') {
          reqData.off_line_file = false;
          startDate = this.downloadNowDateRange?.[0];
          endDate = this.downloadNowDateRange?.[1];
        } else {
          reqData.off_line_file = true;
          startDate = this.downloadDateRange?.[0];
          endDate = this.downloadDateRange?.[1];
        }
        reqData.trans_start_date = startDate ? moment(startDate).format(TIME_FORMAT) : '';
        reqData.trans_end_date = endDate ? moment(endDate).format(TIME_FORMAT) : '';
        const { data } = await acctLogFlowList({ ...reqData });
        this.showDownloadDatePicker = false;
        this.$notify({
          title: '提示',
          message: '文件生成中，前往下载中心下载，令牌:' + data.token_no,
          duration: 0,
        });
      } finally {
        this.downQrcoded = false;
      }
    },
    showAcctDateDialog() {
      this.showDayEndBalanceDialog = true;
      this.acct_date = moment().subtract(1, 'days');
    },
    async downloadDayEndBalance() {
      try {
        this.downQrcoded = true;
        const reqData = this.getDownReqData();
        reqData.mer_huifu_id = this.mer_huifu_id;
        reqData.channel_id = this.channel_huifu_id;
        reqData.user_id = this.user_id;
        reqData.acct_date = this.acct_date ? moment(this.acct_date).format(TIME_FORMAT) : '';
        const { data } = await acctHistoryInfoFlowList({ ...reqData });
        this.showDayEndBalanceDialog = false;
        this.$notify({
          title: '提示',
          message: '文件生成中，前往下载中心下载，令牌:' + data.token_no,
          duration: 0,
        });
      } finally {
        this.downQrcoded = false;
      }
    },
    // eslint-disable-next-line @fone/func-annotation
    closeDialogDownLoad() {
      this.downLoadVisible = false;
    },
    // eslint-disable-next-line @fone/func-annotation
    pay_way_state(row, column, cellValue) {
      const map = {
        A: '支付宝',
        W: '微信',
      };
      return map[cellValue] || '';
    },
    // eslint-disable-next-line @fone/func-annotation
    def_busi_type_state(row, column, cellValue) {
      const map = {
        '01': '直连',
        '02': '测试',
      };
      return map[cellValue] || '';
    },
    // eslint-disable-next-line @fone/func-annotation
    showChannelConfig(row) {
      transportconfigList({
        data: JSON.stringify({
          product_id: row.productId,
          huifu_id: row.huifuId,
        }),
      })
        .then((response) => {
          this.isShowChannelConfig = true;
          const newdata = JSON.parse(response.data);
          this.merchantConfigList = newdata?.result || [];
        })
        .catch(() => {
          this.isShowChannelConfig = false;
        });
    },
    // eslint-disable-next-line @fone/func-annotation
    isShowProduct(product_id) {
      return this.productsCheck.indexOf(product_id) !== -1;
    },
    // eslint-disable-next-line @fone/func-annotation
    onSubmit() {
      this.$refs.form.validate((valid) => {
        // 校验成功
        if (valid) {
          this.pagination_data.page_num = 1;
          this.beginSubmit();
        }
      });
    },
    // eslint-disable-next-line @fone/func-annotation
    downLoadSubmit() {
      this.$refs.form.validate((valid) => {
        // 校验成功
        if (valid) {
          this.pagination_data.page_num = 1;
          //
          if (!this.downLoadForm.verify && this.downLoadForm.is_decrypt === 'Y') {
            this.$message({
              type: 'warning',
              message: '请输入手机验证码',
            });
            return;
          }
          const reqData = this.getDownReqData();
          merInfoListDown({
            ...reqData,
            is_decrypt: this.downLoadForm.is_decrypt,
            verify: this.downLoadForm.verify,
            phone: this.downLoadForm.phone,
          }).then((response) => {
            const newdata = response;
            // this.$notify({
            //   title: '提示',
            //   message: '文件生成中，前往下载中心下载，令牌:' + newdata.token_no,
            //   duration: 0,
            // });
            this.$emit('downLoadSubmit', newdata.token_no);
            this.downLoadVisible = false;
          });
        }
      });
    },
    /**
     * 获取查询数据
     */
    getQueryReqData() {
      const { page_size, page_num } = this.pagination_data;
      const getDateRange = this.getDateRange(this);
      // 服务商控台
      const requestData = {
        custType: this.form.cust_type,
        channelId: this.form.agent_id === '' ? this.channel_huifu_id : this.form.agent_id,
        productId: this.form.product_id,
        huifuId: this.form.mer_huifu_id,
        merName: this.form.mer_name,
        // short_name: this.form.short_name,
        subChannelFlag: 'N',
        isMulti: '',
        status: this.form.state,
        isCurrLevel: this.form.is_curr_level ? 'N' : 'Y',
        isLargeAmtTrans: this.form.is_large_amt_trans,
        regBeginDate: getDateRange.length === 0 ? '' : getDateRange[0],
        regEndDate: getDateRange.length === 0 ? '' : getDateRange[1],
        pageSize: page_size,
        pageNum: page_num,
        merIdentify: this.form.merIdentify, // 商户身份
        merLevel: this.form.merlevel, // 商户层级
        role_type: this.form.roleType,
        subMerchantFlag: this.form.subMerchantFlag,
        extMerId: this.form.extMerId,
        merShortName: this.form.merShortName,
      };
      // 商户控台
      if (this.$SYS_ID === '4') {
        const { includeSub, type, value } = this.form.merchantInfo;
        // 商户号
        if (type === 1) {
          requestData.huifuId = value;
        } else {
          requestData.merName = value;
        }
        requestData.subMerchantFlag = includeSub;
        requestData.includeSelfFlag = 'N';
        requestData.custType = '';
      }
      // 判断at实名认证状态
      switch (this.at_state) {
        case '':
          requestData.aliRealNameAuthStat = '';
          requestData.wxRealNameAuthStat = '';
          break;
        case '1':
          requestData.aliRealNameAuthStat = '0';
          requestData.wxRealNameAuthStat = '0';
          break;
        case '2':
          requestData.aliRealNameAuthStat = '1';
          requestData.wxRealNameAuthStat = '1';
          break;
        case '3':
          requestData.aliRealNameAuthStat = '0';
          requestData.wxRealNameAuthStat = '';
          break;
        case '4':
          requestData.wxRealNameAuthStat = '0';
          requestData.aliRealNameAuthStat = '';
          break;
        default:
      }
      return requestData;
    },
    // eslint-disable-next-line @fone/func-annotation, max-lines-per-function
    beginSubmit() {
      const customParams = {
        channelHuifuId: this.channel_huifu_id,
      };
      this.loading = true;
      const requestData = this.getQueryReqData();
      queryMerListKyc(requestData)
        .then((response) => {
          const newdata = response.data;
          this.table_data = newdata?.result || [];
          // 异步查询ATUB状态并同步到列表数据中
          this.queryATUBStateAndSync(cloneDeep(this.table_data));
          this.pagination_data.total_count = Number(newdata.total);
          this.loading = false;
        })
        .catch(() => {
          this.loading = false;
        });
    },
    // 页面路由跳转
    // eslint-disable-next-line @fone/func-annotation
    gotoPage(path, query, needEncode = false, mainRoute = false) {
      const queryParams = needEncode ? encodeURIComponent(JSON.stringify(query)) : query;
      const router = mainRoute ? this.$mainRouter : this.$router;
      const routerOpt = {};
      const routerNames = {
        '/merch/merchant-detail': 'MerchantDetail',
        '/merch/info-detail': 'MerchDetail',
        '/partners-service/merch/mer-detail-new': 'partnersMerDetailNew',
        '/merch/muti-detail': 'MutiMerchantInfoPage',
      };
      //
      if (routerNames[path]) {
        routerOpt.name = routerNames[path];
        routerOpt.params = {
          query: queryParams,
        };
      } else {
        routerOpt.path = path;
        routerOpt.query = {
          query: queryParams,
        };
      }
      router.push(routerOpt);
    },
    /**
     * 查询商户信息详情
     * @description:
     * @param {*} row
     * @return {*}
     */
    queryDetail(row) {
      const {
        huifuId,
        productId,
        isLargeAmtTrans,
        belongChannelHuifuId,
        belongChannelId,
        showEntry,
        close_mer_time,
        merName,
        merRegName,
        expandId,
      } = row;
      const path = '/merch/merchant-detail';

      // 多通道商户
      // if (isMutliFlag === 'Y') {
      //   path = this.$SYS_ID === '2' ? '/partners-service/merch/mer-detail-new' : '/merch/muti-detail';
      // }

      // this.gotoPage(
      //   path,
      //   {
      //     isLargeAmtTrans,
      //     productId,
      //     is_large_amt_trans: isLargeAmtTrans,
      //     product_id: productId,
      //     mer_huifu_id: huifuId,
      //     belong_channel_huifu_id:
      //       this.$SYS_ID === '2' || this.$SYS_ID === '1' ? belongChannelHuifuId : belongChannelId,
      //     mer_name: this.$SYS_ID === '2' || this.$SYS_ID === '1' ? merName : merRegName,
      //     expand_id: this.$SYS_ID === '2' || this.$SYS_ID === '1' ? expandId : belongChannelId,
      //     close_mer_time: showEntry ? close_mer_time : '',
      //   },
      //   true,
      // );
      const params = {
        isLargeAmtTrans,
        productId,
        is_large_amt_trans: isLargeAmtTrans,
        product_id: productId,
        mer_huifu_id: huifuId,
        belong_channel_huifu_id: this.$SYS_ID === '2' || this.$SYS_ID === '1' ? belongChannelHuifuId : belongChannelId,
        mer_name: this.$SYS_ID === '2' || this.$SYS_ID === '1' ? merName : merRegName,
        expand_id: this.$SYS_ID === '2' || this.$SYS_ID === '1' ? expandId : belongChannelId,
        close_mer_time: showEntry ? close_mer_time : '',
      };
      this.$emit('detailClick', params);
    },

    // eslint-disable-next-line @fone/func-annotation
    hrefSupplement(row) {
      this.gotoPage(
        '/merch/supplement-info',
        {
          huifu_id: row.huifuId,
          product_id: row.productId,
          is_large_amt_trans: row.isLargeAmtTrans,
        },
        true,
      );
    },

    // eslint-disable-next-line @fone/func-annotation
    routeToForm(type) {
      const query = { type };
      //新的跳转页面
      // const path = '/merch/draft-form-normal';
      const path = '/merch/draft-form-normal-new';

      this.$router.push({
        path: path,
        query,
      });
    },
    // eslint-disable-next-line @fone/func-annotation
    routeToFormBigAmount(type, row) {
      console.log('-log- ~ type:', type, row);
      // const query = { type };
      // const path = "/partners-service/merch/draft-form-big-amount";
      // //
      // if (row) {
      //   query.apply_id = row.applyId;
      // }
      // this.$mainRouter.push({
      //   path: path,
      //   query,
      // });
      // // 获取商户入驻时间埋点初始时间
      // setBeginTime(BP_MERCHANT_APPLY_TIME);
    },
    // 银行模式商户入驻
    // eslint-disable-next-line @fone/func-annotation
    routeToFormBank(type, row) {
      const query = { type };
      const path = '/partners-service/merch/draft-form-bank';
      if (row) {
        query.apply_id = row.applyId;
      }
      this.$mainRouter.push({
        path: path,
        query,
      });
      // 获取商户入驻时间埋点初始时间
      setBeginTime(BP_MERCHANT_APPLY_TIME);
    },
    /**
     * 预设商户入驻
     * @param {String} type
     */
    createSelfMer(type) {
      const query = { type };
      //新的跳转页面
      const path = '/merch/draft-form-ser-self';
      this.$router.push({
        path: path,
        query,
      });
      // 获取商户入驻时间埋点初始时间
      setBeginTime(BP_MERCHANT_APPLY_TIME);
    },
    // 处理选择的日期范围
    getDateRange() {
      var dataRange = this.form.date_range;
      var resultDateRange = [];
      if (dataRange === null || undefined === dataRange) {
        return resultDateRange;
      }
      resultDateRange.push(formatDateYYYYMMDD(this.form.date_range[0]));
      resultDateRange.push(formatDateYYYYMMDD(this.form.date_range[1]));

      return resultDateRange;
    },
    // eslint-disable-next-line @fone/func-annotation
    handleSizeChange(val) {
      this.pagination_data.page_size = val;
      this.pagination_data.page_num = 1;
      this.beginSubmit();
    },
    // eslint-disable-next-line @fone/func-annotation
    handlePageNum(val) {
      this.pagination_data.page_num = val;
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.beginSubmit();
        }
      });
    },
    // eslint-disable-next-line @fone/func-annotation
    formateState(row, column, cellValue) {
      const states = this.mer_states;
      for (let i = 0, k = states.length; i < k; i++) {
        if (states[i].code === cellValue) {
          return states[i].desc;
        }
      }
      return '暂无业务合作';
    },
    // eslint-disable-next-line @fone/func-annotation
    formatDatetime(row, column, cellValue) {
      if (cellValue?.length) {
        return formatDatetime(cellValue);
      }
      return '';
    },
    // eslint-disable-next-line @fone/func-annotation
    formatChnllevel(row, column, cellValue) {
      const map = {
        1: '顶级渠道商',
        2: '一级代理商',
        3: '二级代理商',
      };
      return map[cellValue] || '';
    },
    // eslint-disable-next-line @fone/func-annotation
    closeDialog() {
      var currentFileList = this.changeStatForm.file_list;
      if (currentFileList.length > 0) {
        // 调用文件上传子组件方法
        for (let i = 0; i < currentFileList.length; i++) {
          this.$refs.changeStatUpload.deleteUploadValue(currentFileList[i]);
        }
        this.changeStatForm.file_list.length = 0;
      }
      this.changeStatForm.product_id = '';
      this.changeStatForm.huifu_id = '';
      this.changeStatForm.upd_status_reason = '';
      this.changeStatForm.modify_stat = '';
      this.changeMerStatVisible = false;
    },
    // eslint-disable-next-line @fone/func-annotation
    changeMerStat(row) {
      this.changeStatForm.product_id = row.productId;
      this.changeStatForm.huifu_id = row.huifuId;
      this.changeMerStatVisible = true;
      this.changeStatForm.modify_stat = row.status;
    },
    // eslint-disable-next-line @fone/func-annotation
    callChangeMerStat() {
      if (this.changeStatForm.modify_stat === '4') {
        this.$message.error('请切换状态后再提交!');
        return;
      }
      if (this.changeStatForm.upd_status_reason === '') {
        this.$message.error('变更原因必填!');
        return;
      }
      modOneMerStat({
        data: JSON.stringify({
          product_id: this.changeStatForm.product_id,
          huifu_id: this.changeStatForm.huifu_id,
          status: this.changeStatForm.modify_stat,
          upd_status_reason: this.changeStatForm.upd_status_reason,
          file_list: this.converFileList(this.changeStatForm.file_list),
          req_sys_id: 'vuemercon',
          req_seq_id: String(new Date().getTime()),
          req_date: formatDateYYYYMMDD(new Date()),
        }),
      }).then((response) => {
        this.changeMerStatVisible = false;
        this.$alert('商户状态切换' + response.resp_desc, '提示', {
          confirmButtonText: '确定',
        });
        //刷新列表查询页
        this.onSubmit();
      });
    },
    // eslint-disable-next-line @fone/func-annotation
    converFileList(fileList) {
      var newFileList = [];
      if (fileList.length > 0) {
        for (let i = 0; i < fileList.length; i++) {
          const file = {};
          file['file_id'] = fileList[i].file_token;
          file['file_name'] = fileList[i].name;
          file['file_type'] = 'F17';
          newFileList.push(file);
        }
      }
      return newFileList;
    },
    // eslint-disable-next-line @fone/func-annotation
    queryOpenInf() {
      queryOpenInf({
        data: JSON.stringify({
          huifu_id: this.channel_huifu_id,
        }),
      }).then((response) => {
        const newdata = JSON.parse(response.data);

        //M：商户，D：渠道商，U:个人用户
        if (newdata['open_role_type'] === 'D') {
          //N：未开通，Y：已开通
          if (newdata['open_flag'] === 'Y') {
            this.isOpenChannel = true;
            this.productsCheck = newdata['products'] || [];
          }
        }
        //M：商户，D：渠道商，U:个人用户
        else if (newdata['open_role_type'] === 'M') {
          //N：未开通，Y：已开通
          if (newdata['open_flag'] === 'Y') {
            this.isOpenMerchant = true;
            this.productsCheck = newdata['products'] || [];
          }
        }
        // this.onSubmit()
      });
    },
    // eslint-disable-next-line @fone/func-annotation
    openMerchant(row) {
      let open_type = 'M';
      if (this.isOpenMerchant) {
        open_type = 'U';
      }
      openMerchant({
        data: JSON.stringify({
          huifu_id: row.huifuId,
          product_id: row.productId,
          open_type: open_type,
          open_flag: 'Y',
          nature: '2',
        }),
      }).then(() => {
        this.$message({
          showClose: true,
          message: '操作成功',
          type: 'success',
          onClose: () => {
            window.location.reload(true);
          },
        });
      });
    },

    /**
     * 点击 补充资料 按钮
     * @param {object} row table行数据
     */
    haddleAddInfo(row) {
      this.currentMerRow = row;
      this.showUpdateInfoDialog = true;
    },

    /**
     * 点击商户状态开启、关闭按钮
     * @param {object} row 行数据
     * @return {void}
     */
    async handelMerStatus(row) {
      this.currentMerRow = row;
      // 点击开启
      if (row.status === '6') {
        const power = await this.openMerchantPower(row);
        // 判断是否有权限开启商户
        if (power) {
          this.updateMerStatusVisible = true;
        } else {
          this.$message.warning('您无法开启此商户，请联系业务运营开通！');
        }
      } else {
        this.updateMerStatusVisible = true;
      }
    },
    /**
     * 判断是否有权限开启商户
     * @param {Object} row 行数据
     * @return {Boolean} true: 有开启权限 false: 没有开启权限
     */
    async openMerchantPower(row) {
      const { productId, huifuId } = row;
      const param = {
        huifu_id: huifuId,
        product_id: productId,
        operate_type: 'R',
      };
      const { data } = await changeRecord(param);
      const { busi_status_log_list } = data;
      if (Array.isArray(busi_status_log_list) && busi_status_log_list.length) {
        const flag = busi_status_log_list[0].apply_type === '3' ? true : false;
        return flag;
      }
      return false;
    },
    /**
     * 资料补充 提交成功
     */
    updateInfoSuccess() {
      this.$confirm('资料已提交，请耐心等待审核。', {
        confirmButtonText: '知道了',
        showCancelButton: false,
        type: 'success',
      });
      // 刷新表格数据
      this.beginSubmit();
    },

    /**
     * 资料补充入口显示
     * @description  资料后审状态是N（拒绝），有补充资料列表，且在关闭时间之内，显示入口
     * @param {object} row table行数据
     * @return {Boolean}
     */
    showAuditEntry(row) {
      const { closeMerTime, afterAuditStatus, supMaterialsType } = row;
      let showEntry = false;

      // 存在关闭时间
      if (closeMerTime) {
        const currentDate = moment();
        const closeDate = moment(closeMerTime);
        // 当前在后审关闭日期之内
        const merInDate = closeDate.diff(currentDate, 'days') >= 0;
        showEntry = afterAuditStatus === 'N' && supMaterialsType && merInDate;
        row.showEntry = showEntry;
      }
      return showEntry;
    },

    // 点击商户入驻
    merApply() {
      if (this.$SYS_ID === '2' || this.$SYS_ID === '1') {
        this.showLayer = !this.showLayer;
      } else {
        this.routeToForm('create');
      }
    },
    // 获取是否允许商户开通银行模式\是否允许商户开通大额转账权限
    getEntryPermission() {
      const { channel_huifu_id, products } = this;
      const promiseList = [];
      // 获取渠道商详情
      products.forEach((productId) => {
        const p = new Promise((resolve) => {
          queryChannelDetailGalv({
            productId: productId.product_id,
            huifuId: channel_huifu_id,
          }).then((res) => {
            resolve(res.data);
          });
        });
        promiseList.push(p);
      });
      Promise.all(promiseList).then((res = []) => {
        // 是否允许商户开通银行模式flag列表
        const allowMerOpenXsFlagList = [];
        // 是否允许商户开通大额转账flag列表
        const allowLargeAmtTransFlagList = [];
        res.forEach((item) => {
          const { allowMerOpenXsFlag, allowLargeAmtTransFlag } = item;
          allowMerOpenXsFlagList.push(allowMerOpenXsFlag);
          allowLargeAmtTransFlagList.push(allowLargeAmtTransFlag);
        });
        // 多产品只要有一个开即显示入口
        this.allowMerOpenXsFlag = allowMerOpenXsFlagList.includes('Y');
        this.allowLargeAmtTransFlag = allowLargeAmtTransFlagList.includes('Y');
      });
    },
    /**
     * 批量查询ATUB状态且同步到列表数据
     * @param {Array} merInfoList
     */
    async queryATUBStateAndSync(merInfoList) {
      // 判断是否有需要同步的数据
      if (merInfoList?.length) {
        const idList = [];
        merInfoList.forEach((item) => {
          const { huifuId, productId } = item;
          idList.push({
            huifuId,
            productId,
          });
        });
        const { data } = await queryATUBStatusListKyc({ merInfos: idList });
        const { merBusiStatusInfos } = data;
        // 判断是否有正确的返回
        if (Array.isArray(merBusiStatusInfos) && merBusiStatusInfos.length) {
          const statusInfo = {
            alipayRespDesc: '',
            alipayStatus: '',
            posPayStatus: '',
            posPayRespDesc: '',
            unionPayStatus: '',
            unionPayRespDesc: '',
            wechatPayRespDesc: '',
            wechatPayStatus: '',
          };
          // 合并初始数据
          merBusiStatusInfos.forEach((item) => {
            defaults(item, statusInfo);
          });
          this.table_data = unionArraysByProperty(this.table_data, merBusiStatusInfos, 'huifuId');
        }
      }
    },
    /**
     * 同步ATUB状态
     * @param {Object} row
     * @param {String} stateName
     */
    checkATUBState(row, stateName) {
      let state = 0;
      // 判断状态是否开通成功
      if (row[stateName] === 'S') {
        state = 2;
        // 处理中
      } else if (row[stateName] === 'P') {
        state = 4;
        // 失败
      } else if (row[stateName] === 'F') {
        state = 3;
        // 未开通, 初始中
      } else if (row[stateName] === '' || row[stateName] === 'I') {
        state = 5;
      }
      return state;
    },
    /**
     * 跳转账户信息页面
     * @param {object} row 单条数据
     */
    jumpToAcctInfoListPage(row) {
      const { huifuId: huifu_id, productId: product_id } = row;
      const data = { huifu_id, product_id, show_apply_cash_flag: false };
      this.$emit('accountInfoClick', data);
      // this.$mainRouter.push({
      //   path: '/pa-acct-web/acct/inaccount',
      //   query: { param: encodeURIComponent(JSON.stringify(data)) },
      // });
    },
  },
};
</script>

<style lang="scss" scoped>
@import '../../src/styles/element-variables.scss';

.btn-wrap {
  position: relative;
  margin-left: 16px;

  .layer {
    position: absolute;
    z-index: 100;
    top: 46px;
    right: 0;
    width: 108px;
    height: 116px;
    background: #fff;
    box-shadow: $--box-shadow-base;

    .lay-item {
      height: 36px;
      padding: 0 12px;
      cursor: pointer;
      font-weight: normal;
      line-height: 36px;
      outline: none;
      user-select: none;

      span {
        color: $--color-text-primary;
        font-size: 14px;
      }

      &.active,
      &:hover {
        background: $--border-color-extra-light;
      }
    }
  }
}

.operate {
  .el-button + .el-button {
    margin-left: 0;
  }

  .el-button {
    margin-right: 10px;
  }
}

.divider {
  width: 100%;
  height: 0;
  border-bottom: 1px dashed #e5e6eb;
  margin-bottom: 20px;
}

.custom-form-item {
  ::v-deep .el-form-item__label {
    width: 100%;
  }

  .form-item-label {
    display: flex;
    justify-content: space-between;
  }
}

.state_class {
  color: #0d6eff;
  cursor: pointer;
}

::v-deep .el-table__fixed-right {
  height: 100%;
}

.stated_class,
.success_state {
  color: green;
}

.tooltip_txt {
  width: 356px;
}

.fail_state {
  color: red;
}

.loading-state {
  color: #ccc;
}
</style>
