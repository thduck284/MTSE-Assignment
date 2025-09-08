import React, { useState, useEffect, useCallback } from "react";
import { Card, Row, Col, Spin, Alert, Pagination, Input, Select, Button, Space, Tag } from "antd";
import { SearchOutlined, FilterOutlined, ClearOutlined, CarOutlined } from "@ant-design/icons";
import { getVehiclesApi } from "../util/api";
import { debounce } from "lodash";

const { Meta } = Card;
const { Option } = Select;

const HomePage = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [pageSize] = useState(6);
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedModel, setSelectedModel] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  // For storing all available filter options
  const [allVehicles, setAllVehicles] = useState([]);

  const fetchVehicles = async (page = 1, search = "") => {
    try {
      setLoading(true);
      setError(null);

      const response = await getVehiclesApi(page, pageSize, search);
      setVehicles(response.vehicles);
      setTotal(response.total);
      console.log("vehicles", response);
    } catch (err) {
      console.error("Error fetching vehicles:", err);
      setError("Không thể tải danh sách xe. Vui lòng thử lại!");
    } finally {
      setLoading(false);
    }
  };

  // Fetch all vehicles for filter options (only once)
  const fetchAllVehicles = async () => {
    try {
      // Fetch with a large limit to get all vehicles for filter options
      const response = await getVehiclesApi(1, 1000, "");
      setAllVehicles(response.vehicles);
    } catch (err) {
      console.error("Error fetching all vehicles for filters:", err);
    }
  };

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((searchValue) => {
      setCurrentPage(1);
      fetchVehicles(1, searchValue);
    }, 300),
    []
  );

  useEffect(() => {
    fetchVehicles(currentPage, searchTerm);
  }, [currentPage]);

  useEffect(() => {
    fetchAllVehicles();
  }, []);

  // Handle search term change
  useEffect(() => {
    if (searchTerm !== "") {
      debouncedSearch(searchTerm);
    } else {
      setCurrentPage(1);
      fetchVehicles(1, "");
    }
  }, [searchTerm, debouncedSearch]);

  // Client-side filtering for additional filters (brand, model, etc.)
  const getFilteredVehicles = () => {
    let filtered = [...vehicles];

    if (selectedBrand) {
      filtered = filtered.filter(car => car.brand === selectedBrand);
    }

    if (selectedModel) {
      filtered = filtered.filter(car => car.model === selectedModel);
    }

    if (selectedYear) {
      filtered = filtered.filter(car => car.year.toString() === selectedYear);
    }

    if (selectedColor) {
      filtered = filtered.filter(car => car.color === selectedColor);
    }

    if (selectedStatus) {
      filtered = filtered.filter(car => car.status === selectedStatus);
    }

    return filtered;
  };

  const filteredVehicles = getFilteredVehicles();

  // Get unique values for filters from all vehicles
  const getBrands = () => [...new Set(allVehicles.map(car => car.brand))];
  const getModels = () => [...new Set(allVehicles.map(car => car.model))];
  const getYears = () => [...new Set(allVehicles.map(car => car.year))].sort((a, b) => b - a);
  const getColors = () => [...new Set(allVehicles.map(car => car.color))];
  const getStatuses = () => [...new Set(allVehicles.map(car => car.status))];

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleRetry = () => {
    fetchVehicles(currentPage, searchTerm);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedBrand("");
    setSelectedModel("");
    setSelectedYear("");
    setSelectedColor("");
    setSelectedStatus("");
    setCurrentPage(1);
    fetchVehicles(1, "");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "available": return "green";
      case "sold": return "red";
      case "maintenance": return "orange";
      default: return "blue";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "available": return "Có sẵn";
      case "sold": return "Đã bán";
      case "maintenance": return "Bảo trì";
      default: return status;
    }
  };

  if (error) {
    return (
      <div style={{ padding: 20 }}>
        <Alert
          message="Lỗi"
          description={error}
          type="error"
          showIcon
          action={
            <Button type="link" onClick={handleRetry} style={{ color: "#ff4d4f" }}>
              Thử lại
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: "100vh", 
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: "20px"
    }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{
          background: "rgba(255, 255, 255, 0.95)",
          borderRadius: "20px",
          padding: "30px",
          marginBottom: "30px",
          backdropFilter: "blur(10px)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
        }}>
          <div style={{ textAlign: "center", marginBottom: "30px" }}>
            <h1 style={{
              fontSize: "2.5rem",
              fontWeight: "700",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "10px"
            }}>
              <CarOutlined style={{ marginRight: "15px" }} />
              Showroom Siêu Xe
            </h1>
            <p style={{ fontSize: "1.1rem", color: "#666", margin: 0 }}>
              Khám phá bộ sưu tập xe sang trọng và hiệu suất cao
            </p>
          </div>

          {/* Search and Filter Controls */}
          <div style={{ marginBottom: "20px" }}>
            <Row gutter={[16, 16]} align="middle">
              <Col xs={24} sm={12} md={8}>
                <Input
                  placeholder="Tìm kiếm theo thương hiệu, mẫu xe, mô tả..."
                  prefix={<SearchOutlined />}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  size="large"
                  style={{ borderRadius: "12px" }}
                  allowClear
                />
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Button
                  type={showFilters ? "primary" : "default"}
                  icon={<FilterOutlined />}
                  onClick={() => setShowFilters(!showFilters)}
                  size="large"
                  style={{ borderRadius: "12px", width: "100%" }}
                >
                  {showFilters ? "Ẩn bộ lọc" : "Hiển thị bộ lọc"}
                </Button>
              </Col>
              <Col xs={24} sm={24} md={8}>
                <Button
                  icon={<ClearOutlined />}
                  onClick={clearFilters}
                  size="large"
                  style={{ borderRadius: "12px", width: "100%" }}
                >
                  Xóa bộ lọc
                </Button>
              </Col>
            </Row>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div style={{
              background: "#f8f9fa",
              borderRadius: "15px",
              padding: "25px",
              marginTop: "20px"
            }}>
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} md={8}>
                  <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>Thương hiệu</label>
                  <Select
                    placeholder="Chọn thương hiệu"
                    value={selectedBrand}
                    onChange={setSelectedBrand}
                    style={{ width: "100%" }}
                    size="large"
                    allowClear
                  >
                    {getBrands().map(brand => (
                      <Option key={brand} value={brand}>{brand}</Option>
                    ))}
                  </Select>
                </Col>
                <Col xs={24} sm={12} md={8}>
                  <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>Mẫu xe</label>
                  <Select
                    placeholder="Chọn mẫu xe"
                    value={selectedModel}
                    onChange={setSelectedModel}
                    style={{ width: "100%" }}
                    size="large"
                    allowClear
                  >
                    {getModels().map(model => (
                      <Option key={model} value={model}>{model}</Option>
                    ))}
                  </Select>
                </Col>
                <Col xs={24} sm={12} md={8}>
                  <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>Năm sản xuất</label>
                  <Select
                    placeholder="Chọn năm"
                    value={selectedYear}
                    onChange={setSelectedYear}
                    style={{ width: "100%" }}
                    size="large"
                    allowClear
                  >
                    {getYears().map(year => (
                      <Option key={year} value={year.toString()}>{year}</Option>
                    ))}
                  </Select>
                </Col>
                <Col xs={24} sm={12} md={8}>
                  <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>Màu sắc</label>
                  <Select
                    placeholder="Chọn màu sắc"
                    value={selectedColor}
                    onChange={setSelectedColor}
                    style={{ width: "100%" }}
                    size="large"
                    allowClear
                  >
                    {getColors().map(color => (
                      <Option key={color} value={color}>{color}</Option>
                    ))}
                  </Select>
                </Col>
                <Col xs={24} sm={12} md={8}>
                  <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>Tình trạng</label>
                  <Select
                    placeholder="Chọn tình trạng"
                    value={selectedStatus}
                    onChange={setSelectedStatus}
                    style={{ width: "100%" }}
                    size="large"
                    allowClear
                  >
                    {getStatuses().map(status => (
                      <Option key={status} value={status}>{getStatusText(status)}</Option>
                    ))}
                  </Select>
                </Col>
              </Row>
            </div>
          )}

          {/* Results count */}
          <div style={{ marginTop: "20px", textAlign: "center" }}>
            <Tag color="blue" style={{ fontSize: "14px", padding: "5px 15px" }}>
              Tìm thấy {filteredVehicles.length} xe
              {searchTerm && ` (tìm kiếm: "${searchTerm}")`}
            </Tag>
          </div>
        </div>

        {/* Vehicle Cards */}
        <Spin spinning={loading} tip="Đang tải danh sách xe..." size="large">
          <Row gutter={[24, 24]}>
            {filteredVehicles.map((car) => (
              <Col key={car.id} xs={24} sm={12} md={8} lg={6}>
                <Card
                  hoverable
                  style={{
                    borderRadius: "20px",
                    overflow: "hidden",
                    height: "100%",
                    border: "none",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                    transition: "all 0.3s ease",
                  }}
                  bodyStyle={{ padding: "20px" }}
                  cover={
                    <div style={{ 
                      height: "220px", 
                      overflow: "hidden",
                      position: "relative"
                    }}>
                      <img
                        alt={car.model}
                        src={`http://localhost:8080/public${car.image_url}`}
                        style={{ 
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform 0.3s ease"
                        }}
                        onError={(e) => {
                          e.target.src = "/placeholder-car.png";
                        }}
                      />
                      <div style={{
                        position: "absolute",
                        top: "15px",
                        right: "15px"
                      }}>
                        <Tag 
                          color={getStatusColor(car.status)}
                          style={{ 
                            fontWeight: "600",
                            borderRadius: "20px",
                            border: "none"
                          }}
                        >
                          {getStatusText(car.status)}
                        </Tag>
                      </div>
                    </div>
                  }
                >
                  <div style={{ height: "100%" }}>
                    <h3 style={{
                      fontSize: "1.3rem",
                      fontWeight: "700",
                      margin: "0 0 10px 0",
                      color: "#2c3e50"
                    }}>
                      {car.brand} {car.model}
                    </h3>
                    
                    <p style={{
                      color: "#7f8c8d",
                      fontSize: "0.95rem",
                      lineHeight: "1.5",
                      marginBottom: "15px"
                    }}>
                      {car.description}
                    </p>

                    <div style={{ marginTop: "auto" }}>
                      <Row gutter={[8, 8]}>
                        <Col span={12}>
                          <div style={{ fontSize: "0.9rem", color: "#34495e" }}>
                            <strong>Năm:</strong> {car.year}
                          </div>
                        </Col>
                        <Col span={12}>
                          <div style={{ fontSize: "0.9rem", color: "#34495e" }}>
                            <strong>Màu:</strong> {car.color}
                          </div>
                        </Col>
                        <Col span={24}>
                          <div style={{ fontSize: "0.9rem", color: "#34495e" }}>
                            <strong>Km:</strong> {car.mileage.toLocaleString()} km
                          </div>
                        </Col>
                      </Row>
                    </div>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </Spin>

        {/* No results message */}
        {!loading && filteredVehicles.length === 0 && (
          <div style={{
            textAlign: "center",
            background: "rgba(255, 255, 255, 0.95)",
            borderRadius: "20px",
            padding: "40px",
            backdropFilter: "blur(10px)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
          }}>
            <CarOutlined style={{ fontSize: "4rem", color: "#ddd", marginBottom: "20px" }} />
            <h3 style={{ color: "#666", marginBottom: "10px" }}>Không tìm thấy xe nào</h3>
            <p style={{ color: "#999" }}>
              {searchTerm ? `Không có kết quả cho "${searchTerm}"` : "Thử điều chỉnh bộ lọc của bạn"}
            </p>
          </div>
        )}

        {/* Pagination */}
        {!loading && total > pageSize && filteredVehicles.length > 0 && (
          <div style={{
            textAlign: "center",
            marginTop: "40px",
            background: "rgba(255, 255, 255, 0.95)",
            borderRadius: "20px",
            padding: "25px",
            backdropFilter: "blur(10px)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
          }}>
            <Pagination
              current={currentPage}
              pageSize={pageSize}
              total={total}
              onChange={handlePageChange}
              showSizeChanger={false}
              showQuickJumper
              showTotal={(total, range) => 
                `${range[0]}-${range[1]} của ${total} xe`
              }
              size="large"
              style={{
                "& .ant-pagination-item": {
                  borderRadius: "8px"
                }
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;