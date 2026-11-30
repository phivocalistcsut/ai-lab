window.AI_CURRICULUM = [
  {
    id: "python-numpy", module: "foundations", minutes: 25,
    title: "Python, NumPy và hình dạng dữ liệu",
    summary: "Dùng một bảng điểm nhỏ để làm quen với mảng, trục và thao tác trên cả cột dữ liệu.",
    sections: [
      { title: "Hàng là mẫu, cột là đặc trưng", text: "Một bảng ghi 3 sinh viên và 2 môn có hình dạng (3, 2). Khi xây mô hình, ta thường gọi bảng đặc trưng là X có dạng (số mẫu, số đặc trưng). Nếu mục tiêu là dự đoán sinh viên có hoàn thành khóa học hay không, các nhãn thuộc về một mảng y riêng, có một giá trị cho mỗi sinh viên." },
      { title: "Đọc đúng trục", text: "X[:, 0] lấy cột đầu tiên của mọi hàng. X.mean(axis=0) gộp các hàng và trả về trung bình mỗi cột. X.mean(axis=1) gộp các cột và trả về trung bình mỗi hàng. Hãy đoán hình dạng đầu ra trước khi chạy biểu thức." },
      { title: "Kiểm tra dữ liệu trước khi tính", text: "Dùng X.shape để kiểm tra kích thước và X.dtype để kiểm tra kiểu số. Nếu một điểm bị thiếu, hãy giữ dấu hiệu thiếu và xem xét lý do. Giá trị thiếu và điểm 0 có ý nghĩa khác nhau. Với số thực NaN, np.isnan(X) chỉ ra những ô cần kiểm tra." }
    ],
    example: { title: "Ba sinh viên và hai môn", text: "Đọc kết quả theo hàng và cột. Mỗi phần tử của trung bình theo trục 0 là kết quả của một môn.", code: `import numpy as np

X = np.array([[6, 8], [7, 9], [8, 10]])
print(X.shape)          # (3, 2)
print(X[:, 0])          # [6 7 8]
print(X.mean(axis=0))   # [7. 9.]
print(X.mean(axis=1))   # [7. 8. 9.]` },
    exercise: { prompt: "Với X ở ví dụ, viết biểu thức lấy điểm trung bình của sinh viên thứ hai, rồi tạo mảng Boolean cho biết ai có điểm trung bình từ 8 trở lên.", hint: "Tính trung bình theo từng hàng. NumPy đánh chỉ số từ 0, nên sinh viên thứ hai có chỉ số 1.", solution: "Dùng diem_tb = X.mean(axis=1). Giá trị diem_tb[1] là 8.0. Biểu thức diem_tb >= 8 trả về [False, True, True]." },
    quiz: [
      { question: "Một bảng X có 120 mẫu và 4 đặc trưng. X.shape bằng bao nhiêu?", options: ["(4, 120)", "(120, 4)", "(480,)"], answer: 1, explanation: "Mỗi mẫu chiếm một hàng và mỗi đặc trưng chiếm một cột." },
      { question: "Biểu thức nào dùng để lấy trung bình cho mỗi đặc trưng?", options: ["X.mean()", "X.mean(axis=1)", "X.mean(axis=0)"], answer: 2, explanation: "axis=0 gộp theo chiều hàng, giữ lại một giá trị cho mỗi cột." }
    ]
  },
  {
    id: "math-optimization", module: "foundations", minutes: 30,
    title: "Vectơ, sai số và gradient descent",
    summary: "Tính dự đoán bằng tích vô hướng rồi tự cập nhật trọng số để giảm sai số.",
    sections: [
      { title: "Mỗi đặc trưng có một trọng số", text: "Nếu x = [diện tích, số phòng] và w = [w₁, w₂] thì dự đoán tuyến tính là ŷ = w₁x₁ + w₂x₂ + b. b là hệ số chặn. Với cả bảng X, biểu thức X @ w + b tạo một dự đoán cho mỗi hàng." },
      { title: "Hàm mất mát cho biết sai bao nhiêu", text: "Bình phương sai số e = ŷ − y đảm bảo sai cùng độ lớn theo hai hướng bị phạt như nhau. MSE là trung bình của e² trên các mẫu. Đơn vị của MSE là bình phương đơn vị của y. Khi cần diễn giải theo đơn vị gốc, ta có thể dùng căn bậc hai của MSE, tức RMSE." },
      { title: "Đi ngược chiều gradient", text: "Xét một mẫu và ŷ = wx. Đạo hàm của (wx − y)² theo w là 2x(wx − y). Với tốc độ học η, bước cập nhật là w ← w − η × đạo hàm. Nếu bước quá lớn, trọng số có thể vượt qua điểm tối ưu và làm sai số tăng." }
    ],
    example: { title: "Một bước cập nhật trọng số", text: "Dùng một cặp x = 2, y = 6 và bắt đầu từ w = 0. Đích ở đây là w = 3, vì 3 × 2 = 6.", code: `x, y = 2, 6
w, lr = 0.0, 0.1
loss_before = (w * x - y) ** 2
gradient = 2 * x * (w * x - y)
w -= lr * gradient
loss_after = (w * x - y) ** 2
print(f"w={w:.2f}, loss: {loss_before:.2f} → {loss_after:.2f}")` },
    exercise: { prompt: "Tính bằng tay một bước gradient descent từ w = 0 nếu đổi tốc độ học thành 0,5. So sánh sai số trước và sau.", hint: "Tại w = 0, đạo hàm là 2 × 2 × (0 − 6). Thay vào bước cập nhật trước khi tính lại loss.", solution: "Đạo hàm bằng −24, nên w mới là 12, ŷ = 24 và loss = (24 − 6)² = 324. Loss ban đầu là 36. Tốc độ học 0,5 đã đưa w đi quá xa." },
    quiz: [
      { question: "Với x = [2, 1], w = [3, −2] và b = 1, dự đoán là bao nhiêu?", options: ["3", "5", "7"], answer: 1, explanation: "Tích vô hướng là 2 × 3 + 1 × (−2) = 4. Cộng b bằng 1 cho kết quả 5." },
      { question: "Nếu đạo hàm theo w đang dương và tốc độ học dương, bước gradient descent làm w thay đổi thế nào?", options: ["Giảm", "Tăng", "Giữ nguyên"], answer: 0, explanation: "Ta trừ một số dương bằng tốc độ học nhân với đạo hàm." }
    ]
  },
  {
    id: "supervised-learning", module: "ml", minutes: 35,
    title: "Hồi quy, phân loại và mô hình cơ sở",
    summary: "Nhận diện loại bài toán và huấn luyện mô hình phân loại đầu tiên với dữ liệu hoa Iris.",
    sections: [
      { title: "Chọn bài toán dựa trên đầu ra", text: "Dự đoán giá thuê hoặc nhiệt độ là hồi quy vì đầu ra là đại lượng số. Dự đoán loài hoa hoặc email thuộc nhóm nào là phân loại vì đầu ra là một nhóm. Tên lớp trong dữ liệu có thể được mã hóa bằng số nguyên. Những con số đó vẫn đại diện cho nhóm." },
      { title: "Huấn luyện và suy luận", text: "Với scikit-learn, fit(X_train, y_train) học tham số từ tập huấn luyện. predict(X_test) dùng các tham số đã học để tạo dự đoán. Tách dữ liệu từ đầu giúp ta đo hiệu quả trên các mẫu mô hình chưa dùng khi học." },
      { title: "Đặt một mức so sánh", text: "Mô hình cơ sở (baseline) cho biết một quy tắc đơn giản đạt được gì. Ví dụ, DummyClassifier dự đoán lớp xuất hiện nhiều nhất trong tập huấn luyện. Với hồi quy, thử hằng số là trung bình tập huấn luyện và so sánh MAE hoặc RMSE." }
    ],
    example: { title: "So sánh Logistic Regression với dự đoán lớp phổ biến", text: "Dùng bộ Iris đi kèm scikit-learn, gồm bốn phép đo của hoa và ba loài. Hai mô hình nhận cùng một phép chia dữ liệu.", code: `from sklearn.datasets import load_iris
from sklearn.dummy import DummyClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)
baseline = DummyClassifier(strategy="most_frequent")
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
for estimator in (baseline, model):
    estimator.fit(X_train, y_train)
    print(type(estimator).__name__, estimator.score(X_test, y_test))` },
    exercise: { prompt: "Chỉ giữ 2 đặc trưng đầu của Iris, chạy lại so sánh và ghi độ chính xác của hai mô hình. Viết một nhận xét về giới hạn của kết quả.", hint: "Thêm dòng X = X[:, :2] trước lệnh chia dữ liệu. Giữ nguyên random_state để so với kết quả ban đầu.", solution: "Cắt X trước khi chia nhưng giữ nguyên y và cấu hình chia. Baseline vẫn xem cùng các nhãn huấn luyện nên điểm giữ nguyên. Điểm của Logistic Regression có thể giảm vì hai cột về cánh hoa đã bị bỏ. Một lần chia chỉ cho một ước lượng trên một nhóm mẫu." },
    quiz: [
      { question: "Dự đoán số phút giao hàng là dạng bài toán nào?", options: ["Hồi quy", "Phân loại", "Phân cụm"], answer: 0, explanation: "Số phút là đại lượng số. Ta có thể đo sai số dự đoán bằng đơn vị phút." },
      { question: "DummyClassifier với strategy='most_frequent' dùng thông tin gì khi học?", options: ["Độ lớn từng đặc trưng", "Nhãn xuất hiện nhiều nhất trong tập train", "Nhãn trong tập test"], answer: 1, explanation: "Mô hình cơ sở này dùng tần suất của nhãn train để chọn một lớp duy nhất." }
    ]
  },
  {
    id: "model-evaluation", module: "ml", minutes: 35,
    title: "Đánh giá mô hình và rò rỉ dữ liệu",
    summary: "Tính precision, recall và F1 từ ví dụ gần gũi. Biết khi nào cần train, validation và test.",
    sections: [
      { title: "Mỗi tập có một vai trò", text: "Train dùng để học tham số. Validation dùng để chọn siêu tham số, ngưỡng hoặc cấu hình. Test được giữ lại để đánh giá sau khi chốt lựa chọn. Dữ liệu theo thời gian thường cần chia theo thứ tự thời gian. Nếu nhiều dòng thuộc cùng một người, hãy cân nhắc chia theo nhóm người." },
      { title: "Tìm thông tin đến từ tương lai", text: "Nếu mô hình cảnh báo sinh viên có nguy cơ trượt vào giữa kỳ, điểm cuối kỳ sẽ chưa tồn tại lúc dự đoán. Điểm đó làm rò rỉ thông tin. Ngay cả phép chuẩn hóa cũng có thể gây rò rỉ nếu học trung bình toàn bộ dữ liệu. Dùng Pipeline để mỗi phép fit nằm trong phần train của phép chia tương ứng." },
      { title: "Đếm lỗi trước khi chọn chỉ số", text: "Precision là TP/(TP+FP), tức tỷ lệ cảnh báo đúng trong số cảnh báo được phát. Recall là TP/(TP+FN), tức tỷ lệ ca dương thật được phát hiện. F1 là trung bình điều hòa của precision và recall, do đó giảm mạnh khi một trong hai giá trị thấp. Hãy cân nhắc hậu quả của cả FP và FN trước khi chọn chỉ số." }
    ],
    example: { title: "Cảnh báo 100 trường hợp", text: "Mô hình bắt đúng 6 trong 10 ca thật và báo nhầm 3 trong 90 ca còn lại. Hàng của ma trận là nhãn thật và cột là dự đoán.", code: `from sklearn.metrics import confusion_matrix, precision_score, recall_score

y_true = [1] * 10 + [0] * 90
y_pred = [1] * 6 + [0] * 4 + [1] * 3 + [0] * 87
print(confusion_matrix(y_true, y_pred, labels=[0, 1]))
print(f"Precision: {precision_score(y_true, y_pred):.2f}")
print(f"Recall: {recall_score(y_true, y_pred):.2f}")` },
    exercise: { prompt: "Một ngưỡng thấp hơn bắt đúng 8 ca và báo nhầm 7 ca. Tính precision và recall mới. Nếu bỏ sót có chi phí cao, bạn sẽ cân nhắc điều gì?", hint: "Dùng TP = 8, FP = 7 và FN = 10 − 8. So với ngưỡng ban đầu có TP = 6 và FP = 3.", solution: "Precision = 8/15 ≈ 0,53, recall = 8/10 = 0,80. So với 0,67 và 0,60, ngưỡng mới phát hiện thêm 2 ca, đồng thời tạo thêm 4 cảnh báo nhầm. Chọn ngưỡng trên tập validation theo mức chi phí hoặc năng lực xử lý cảnh báo." },
    quiz: [
      { question: "Khi đánh giá Pipeline chuẩn hóa và phân loại, bộ chuẩn hóa nên học trung bình của tập nào?", options: ["Train", "Test", "Train và test gộp lại"], answer: 0, explanation: "Bộ chuẩn hóa được fit trên train. Validation và test chỉ được transform bằng tham số đã học." },
      { question: "Dữ liệu có 990 ca âm và 10 ca dương. Luôn đoán âm đạt accuracy 99%. Recall lớp dương là bao nhiêu?", options: ["99%", "1%", "0%"], answer: 2, explanation: "Mô hình bỏ sót cả 10 ca dương, nên TP = 0 và recall = 0/10." }
    ]
  },
  {
    id: "pytorch-training", module: "dl", minutes: 40,
    title: "Mạng neural và vòng lặp PyTorch",
    summary: "Tự viết các bước forward, tính loss, backward và cập nhật tham số bằng PyTorch.",
    sections: [
      { title: "Tầng tuyến tính và hàm kích hoạt", text: "Một tầng tuyến tính tạo Wx + b. Ghép các tầng tuyến tính liên tiếp vẫn cho một phép biến đổi tuyến tính có hệ số chặn. Hàm kích hoạt như ReLU(x) = max(0, x) giúp mạng biểu diễn quan hệ phi tuyến giữa đầu vào và đầu ra." },
      { title: "Bốn bước trong mỗi batch", text: "Tính logits bằng forward. Từ logits và nhãn, tính loss. Gọi loss.backward() để tính gradient. Gọi optimizer.step() để cập nhật tham số. Đặt optimizer.zero_grad() trước backward mỗi lượt khi muốn gradient của lượt hiện tại đứng riêng, vì PyTorch mặc định cộng gradient." },
      { title: "Đọc kết quả đánh giá", text: "CrossEntropyLoss nhận logits thô cỡ (batch, số lớp) và nhãn chỉ số lớp kiểu long cỡ (batch,). Dùng model.eval() để chuyển hành vi của các tầng như dropout khi đánh giá. Dùng torch.no_grad() hoặc torch.inference_mode() để bỏ theo dõi gradient trong lúc suy luận." }
    ],
    example: { title: "Mạng nhỏ cho bài toán XOR", text: "Hai đầu vào khác nhau có nhãn 1. Một mạng có ReLU học được đường phân chia phi tuyến trên bốn điểm.", code: `import torch
from torch import nn

torch.manual_seed(7)
X = torch.tensor([[0., 0.], [0., 1.], [1., 0.], [1., 1.]])
y = torch.tensor([0, 1, 1, 0])
model = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 2))
optimizer = torch.optim.Adam(model.parameters(), lr=0.05)
loss_fn = nn.CrossEntropyLoss()

model.train()
for epoch in range(300):
    optimizer.zero_grad()
    loss = loss_fn(model(X), y)
    loss.backward()
    optimizer.step()

model.eval()
with torch.inference_mode():
    print(model(X).argmax(dim=1).tolist())` },
    exercise: { prompt: "Chạy ví dụ rồi bỏ nn.ReLU(). So sánh nhãn dự đoán và giải thích vì sao phiên bản mới khó đúng cả bốn điểm.", hint: "Đặt bốn điểm XOR vào bốn góc hình vuông. Hai điểm nhãn 1 ở hai góc đối diện.", solution: "Không có ReLU, hai lớp tuyến tính gộp lại thành một phép tuyến tính có hệ số chặn. Biên phân lớp là một đường thẳng. Hai cặp điểm đối diện của XOR không thể được tách hoàn toàn bằng một đường thẳng." },
    quiz: [
      { question: "Lệnh nào trực tiếp cập nhật tham số theo gradient?", options: ["loss.backward()", "optimizer.zero_grad()", "optimizer.step()"], answer: 2, explanation: "backward tính gradient. Optimizer dùng gradient để cập nhật tham số trong step." },
      { question: "Với batch 16 mẫu và 10 lớp, logits đưa vào CrossEntropyLoss nên có hình dạng nào?", options: ["(16, 10)", "(10, 16)", "(16,)"], answer: 0, explanation: "Mỗi hàng chứa 10 điểm số, tương ứng 10 lớp của một mẫu." }
    ]
  },
  {
    id: "cnn-vision", module: "dl", minutes: 40,
    title: "CNN và phân loại ảnh",
    summary: "Theo dõi kích thước ảnh qua convolution, pooling và tầng phân loại.",
    sections: [
      { title: "Bộ lọc nhìn vùng nhỏ", text: "Convolution dùng một bộ trọng số nhỏ trên các vùng khác nhau của ảnh. Việc dùng chung trọng số giúp một bộ lọc phản ứng với cùng kiểu rìa hoặc họa tiết ở nhiều vị trí. Các tầng sau có thể ghép phản hồi từ các đặc trưng nhỏ thành cấu trúc lớn hơn." },
      { title: "Theo dõi hình dạng qua từng tầng", text: "PyTorch Conv2d nhận dữ liệu có dạng (N, C, H, W). Với kernel 3, stride 1 và padding 1, từ ảnh 28 × 28 ta vẫn nhận bản đồ 28 × 28. MaxPool2d(2) tiếp theo giảm mỗi chiều còn 14. Tám bộ lọc tạo tám kênh ra và 8 × 14 × 14 giá trị cho mỗi ảnh trước tầng tuyến tính." },
      { title: "Nhìn mẫu sai", text: "Fashion-MNIST gồm ảnh xám 28 × 28 thuộc 10 loại quần áo và phụ kiện. Sau khi huấn luyện, xem ma trận nhầm lẫn và mở một số ảnh mô hình đoán sai. Hai lớp dễ nhầm có thể giống nhau về hình dáng, hoặc dữ liệu có nhiều ảnh khó nhận dạng." }
    ],
    example: { title: "Kiểm tra kích thước trước khi huấn luyện", text: "Đưa vào một batch ảnh giả để kiểm tra các tầng nhanh. Phần feature tạo 8 kênh kích thước 14 × 14, phần head trả 10 logits cho mỗi ảnh.", code: `import torch
from torch import nn

features = nn.Sequential(
    nn.Conv2d(1, 8, kernel_size=3, padding=1),
    nn.ReLU(),
    nn.MaxPool2d(2),
)
head = nn.Sequential(nn.Flatten(), nn.Linear(8 * 14 * 14, 10))
images = torch.zeros(4, 1, 28, 28)
activation = features(images)
logits = head(activation)
print(activation.shape, logits.shape)` },
    exercise: { prompt: "Đổi convolution thành 16 bộ lọc và thêm một MaxPool2d(2) sau pooling hiện tại. Cập nhật Linear để mô hình vẫn trả 10 logits mỗi ảnh.", hint: "Tính chiều của ảnh theo thứ tự 28 → 14 → 7. Số kênh đi theo số bộ lọc.", solution: "Đổi thành nn.Conv2d(1, 16, 3, padding=1), nối thêm nn.MaxPool2d(2) và dùng nn.Linear(16 * 7 * 7, 10). Activation có dạng (4, 16, 7, 7), logits có dạng (4, 10)." },
    quiz: [
      { question: "Trục C trong (N, C, H, W) đại diện cho điều gì?", options: ["Số kênh", "Chiều rộng", "Số ảnh"], answer: 0, explanation: "C là số kênh, ví dụ 1 kênh cho ảnh xám hoặc 3 kênh cho ảnh RGB." },
      { question: "Ảnh 28 × 28 qua Conv2d với kernel 3, stride 1 và padding 1 có chiều không gian nào?", options: ["14 × 14", "26 × 26", "28 × 28"], answer: 2, explanation: "Đệm một pixel về mỗi phía bù cho hai pixel bị giảm do kernel 3." }
    ]
  },
  {
    id: "text-classification", module: "applied", minutes: 35,
    title: "Xử lý văn bản và phân loại bằng TF-IDF",
    summary: "Biến phản hồi tiếng Việt thành đặc trưng số rồi dự đoán chủ đề bằng một mô hình nhỏ.",
    sections: [
      { title: "Từ câu chữ đến vectơ", text: "Mô hình cần đầu vào số. Bag of words ghi lại sự xuất hiện của đơn vị từ vựng. TF-IDF kết hợp mức độ xuất hiện trong một văn bản với mức độ hiếm của đơn vị đó trong cả tập. Một đơn vị quá phổ biến thường mang ít tín hiệu phân loại hơn." },
      { title: "Cụm từ bổ sung ngữ cảnh", text: "Unigram dùng một token, bigram dùng cặp token kế tiếp. Cụm 'không tốt' cho thấy thứ tự từ mang thông tin. Với tiếng Việt, khoảng trắng có thể phân cách các tiếng trong cùng một từ. Bạn có thể thử cụm ký tự hoặc bộ tách từ tiếng Việt rồi so sánh bằng cùng phép đánh giá." },
      { title: "Học từ điển trên tập huấn luyện", text: "Hãy đặt TfidfVectorizer và bộ phân loại trong cùng Pipeline. Từ điển và trọng số IDF được học trên train. Tập đánh giá nên chứa các câu độc lập. Nếu một nhà bán hàng tạo các phản hồi gần trùng nhau, hãy cân nhắc chia theo nhà bán hoặc theo nhóm bản sao." }
    ],
    example: { title: "Phân loại chủ đề phản hồi", text: "Tập câu minh họa gồm hai chủ đề. Thử một câu mới để xem mô hình dự đoán lớp nào. Với dữ liệu nhỏ này, mục tiêu là hiểu chuỗi xử lý.", code: `from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

texts = ["giao hàng nhanh", "chờ giao hàng lâu", "giao hàng trễ",
         "áo rộng vai", "quần sai kích cỡ", "đổi kích cỡ áo"]
labels = ["vận chuyển"] * 3 + ["kích cỡ"] * 3
model = make_pipeline(TfidfVectorizer(ngram_range=(1, 2)),
                      LogisticRegression())
model.fit(texts, labels)
print(model.predict(["giao hàng rất lâu", "áo sai kích cỡ"]))` },
    exercise: { prompt: "Thử câu 'giao trễ và áo rộng'. Giải thích vì sao mô hình chỉ trả một chủ đề và đề xuất cách đánh giá cho bài toán cho phép nhiều chủ đề.", hint: "Mỗi câu huấn luyện trong ví dụ đi kèm đúng một nhãn. Câu mới có tín hiệu của cả hai nhóm.", solution: "Ví dụ được huấn luyện phân loại một nhãn. Để gán nhiều chủ đề, cần dữ liệu mỗi câu có thể mang nhiều nhãn và mô hình đa nhãn, chẳng hạn OneVsRestClassifier với nhãn nhị phân cho từng chủ đề. Có thể báo cáo micro-F1 cùng precision và recall của từng chủ đề." },
    quiz: [
      { question: "Trong bigram theo khoảng trắng, đoạn 'giao hàng nhanh' tạo hai cụm nào?", options: ["giao hàng và hàng nhanh", "giao nhanh và hàng nhanh", "giao và nhanh"], answer: 0, explanation: "Bigram trượt qua các cặp token nằm cạnh nhau và giữ thứ tự xuất hiện." },
      { question: "TfidfVectorizer nên học IDF từ đâu?", options: ["Mọi câu, gồm cả test", "Chỉ dữ liệu huấn luyện", "Chỉ nhãn test"], answer: 1, explanation: "IDF là thống kê học từ dữ liệu. Tính nó trên train giúp đánh giá công bằng trên các câu chưa thấy." }
    ]
  },
  {
    id: "transformer-retrieval", module: "applied", minutes: 40,
    title: "Transformer, embedding và tìm kiếm ngữ nghĩa",
    summary: "Hiểu cách attention kết hợp ngữ cảnh. Tính độ tương đồng để chọn đoạn phù hợp cho câu hỏi.",
    sections: [
      { title: "Attention kết hợp thông tin theo ngữ cảnh", text: "Self-attention tính điểm giữa query của token đang xét và key của các token có thể tham chiếu. Điểm được chuẩn hóa thành trọng số rồi dùng để gộp các value. Ví dụ trong câu 'Tôi gửi Mai cuốn sách vì cô ấy cần ôn thi', biểu diễn của 'cô ấy' có thể lấy tín hiệu từ 'Mai'. Trọng số attention tự nó chưa đủ để giải thích toàn bộ dự đoán của mô hình." },
      { title: "Embedding cho phép so sánh câu hỏi với tài liệu", text: "Mô hình embedding ánh xạ một đoạn văn hoặc truy vấn thành một vectơ. Độ tương đồng cosine là tích vô hướng chia cho tích hai độ dài. Giá trị gần 1 biểu thị hai vectơ cùng hướng. Với tìm kiếm ngữ nghĩa, ta xếp hạng các đoạn theo độ tương đồng và xem vài đoạn đầu." },
      { title: "Đánh giá truy xuất độc lập với câu trả lời", text: "Trong RAG, hệ thống truy xuất đoạn liên quan rồi đưa đoạn đó vào ngữ cảnh cho mô hình sinh câu trả lời. Hãy chuẩn bị câu hỏi kèm đoạn đúng và đo tỷ lệ câu hỏi có ít nhất một đoạn đúng trong top k (hit@k). Kiểm tra riêng câu trả lời có căn cứ trong tài liệu hay không, đặc biệt khi truy xuất sai hoặc thiếu." }
    ],
    example: { title: "Xếp hạng ba đoạn bằng cosine", text: "Các vectơ hai chiều được đặt tay để thấy rõ phép tính. Khi làm dự án, tạo vectơ query và tài liệu bằng cùng một mô hình embedding phù hợp với tiếng Việt.", code: `import numpy as np

docs = ["Giờ mở cửa thư viện", "Quy định mượn sách", "Lịch đá bóng"]
vectors = np.array([[1.0, 0.2], [0.9, 0.5], [0.0, 1.0]])
query = np.array([0.9, 0.4])
scores = (vectors @ query) / (
    np.linalg.norm(vectors, axis=1) * np.linalg.norm(query)
)
for i in np.argsort(scores)[::-1]:
    print(docs[i], round(scores[i], 3))` },
    exercise: { prompt: "Đổi query thành [0.1, 1.0]. Dự đoán đoạn nào đứng đầu rồi kiểm tra bằng mã. Nếu 7/10 câu có đoạn đúng trong top 3, hit@3 bằng bao nhiêu?", hint: "Hai vectơ gần cùng hướng cho cosine cao. Với hit@3, mỗi câu chỉ được tính một lần dù có nhiều đoạn đúng.", solution: "Đoạn 'Lịch đá bóng' lên đầu vì vectơ [0.0, 1.0] gần hướng của query mới. Hit@3 bằng 7/10 = 0,70. Chỉ số này đánh giá khả năng truy xuất đoạn đúng trong ba kết quả đầu." },
    quiz: [
      { question: "Nhân một vectơ khác 0 với hằng số dương có ảnh hưởng gì đến cosine với vectơ còn lại?", options: ["Tăng gấp đôi trong mọi trường hợp", "Giảm về 0", "Cosine giữ nguyên"], answer: 2, explanation: "Độ dài và tích vô hướng đều nhân với cùng hệ số, nên hệ số triệt tiêu." },
      { question: "Trong RAG, hit@3 thấp cho thấy cần kiểm tra bước nào trước?", options: ["Truy xuất tài liệu", "Màu trang hiển thị", "Độ dài câu trả lời"], answer: 0, explanation: "Hit@3 thấp nghĩa là đoạn đúng hiếm khi xuất hiện trong ba kết quả truy xuất đầu tiên." }
    ]
  },
  {
    id: "paper-ablation", module: "research", minutes: 40,
    title: "Đọc bài báo và thiết kế ablation",
    summary: "Tách câu hỏi, phương pháp và bằng chứng trong bài báo. Thiết kế một phép so sánh có kiểm soát.",
    sections: [
      { title: "Đọc từ câu hỏi đến bằng chứng", text: "Ở lượt đầu, đọc tóm tắt, mở hình hoặc bảng kết quả chính, rồi tìm hạn chế. Ghi vấn đề mà tác giả muốn giải, thay đổi họ đề xuất, bộ dữ liệu và chỉ số dùng để kiểm tra. Chỉ đọc kỹ phương pháp khi bạn đã xác định được một tuyên bố có thể kiểm chứng." },
      { title: "Chọn baseline có ý nghĩa", text: "Baseline phải đủ mạnh và phù hợp với câu hỏi. Nếu so sánh một mô hình ảnh mới, mô hình tuyến tính đơn giản có thể là mốc đầu tiên. Thêm phương pháp ảnh phổ biến giúp biết mức tăng có vượt kỹ thuật tiêu chuẩn hay không. Ghi rõ điều kiện huấn luyện và ngân sách tính toán của từng mô hình." },
      { title: "Ablation kiểm tra đóng góp của một thành phần", text: "Thử nghiệm ablation bỏ hoặc thay đúng thành phần đang xét. Nếu kiểm tra phép xoay ảnh nhẹ, giữ mô hình, lịch học, phép chia và tập các seed giống nhau. Khi dùng thử nghiệm để chọn cấu hình, so sánh trên validation. Đánh giá test sau khi chốt cấu hình và cách báo cáo." }
    ],
    example: { title: "Bảng kết quả giả lập cho một ablation", text: "Tóm tắt dữ liệu minh họa trên validation. Hai dòng đại diện cho cùng cấu hình CNN và khác nhau ở cách tăng cường dữ liệu.", code: `macro_f1 = {"CNN": 0.84, "CNN + xoay nhẹ": 0.87}
gain = macro_f1["CNN + xoay nhẹ"] - macro_f1["CNN"]
for name, score in macro_f1.items():
    print(f"{name:20s} {score:.2f}")
print(f"Mức tăng: {gain * 100:.1f} điểm phần trăm")` },
    exercise: { prompt: "Muốn kiểm tra dropout có cải thiện macro-F1 trên Fashion-MNIST không, hãy viết giả thuyết và mô tả hai cấu hình, những yếu tố giữ cố định và cách quyết định.", hint: "Có thể dùng hai CNN cùng kiến trúc, với một vị trí dropout đã định. Chọn trước chỉ số chính, tỉ lệ dropout và các seed.", solution: "Giả thuyết: dropout p = 0,3 ở trước tầng phân loại cải thiện macro-F1 validation so với p = 0. Dùng cùng phép chia, cùng kiến trúc, augmentation, cấu hình huấn luyện và tập seed. Báo cáo mức chênh theo từng seed và trung bình. Sau khi chốt cấu hình, đánh giá test và ghi giới hạn của kết luận." },
    quiz: [
      { question: "Bạn vừa đổi dropout vừa tăng số tầng. Kết quả tăng cho phép kết luận gì?", options: ["Hai cấu hình cho kết quả khác nhau trong lần thử này", "Chỉ dropout tạo ra cải thiện", "Chỉ số tầng tạo ra cải thiện"], answer: 0, explanation: "Hai yếu tố thay đổi cùng lúc. Cần thêm cấu hình có kiểm soát để ước lượng đóng góp riêng." },
      { question: "Macro-F1 tăng từ 0,84 lên 0,87. Mức tăng tuyệt đối là bao nhiêu?", options: ["0,3 điểm phần trăm", "3 điểm phần trăm", "30 điểm phần trăm"], answer: 1, explanation: "0,87 − 0,84 = 0,03, tương ứng 3 điểm phần trăm." }
    ]
  },
  {
    id: "reproducible-experiments", module: "research", minutes: 35,
    title: "Thực nghiệm tái lập và báo cáo kết quả",
    summary: "Ghi lại dữ liệu, môi trường và cấu hình để người khác chạy lại thí nghiệm. Tóm tắt biến động giữa các lần chạy.",
    sections: [
      { title: "Lưu các yếu tố ảnh hưởng đến kết quả", text: "Ghi nguồn và phiên bản dữ liệu, cách chia train/validation/test, phiên bản thư viện, mã hoặc commit, siêu tham số và seed. Giữ cùng mã tiền xử lý trong pipeline. Một README với lệnh chạy và đầu ra kỳ vọng giúp người khác kiểm tra quy trình theo từng bước." },
      { title: "Đo sự biến động", text: "Seed giúp lặp lại những lựa chọn ngẫu nhiên trong một thiết lập. Một số phép toán, nền tảng phần cứng và phiên bản thư viện vẫn có thể tạo khác biệt. Chạy nhiều seed và báo cáo trung bình cùng độ lệch chuẩn. Ghi rõ bạn đã đổi khởi tạo, đổi phép chia hay đổi cả hai." },
      { title: "Ghi lại trường hợp mô hình thất bại", text: "Báo cáo kết quả cùng vài nhóm mẫu sai và giả thuyết tại sao sai. Ví dụ ảnh tối, câu tiếng Việt trộn tiếng Anh hoặc lớp ít dữ liệu. Cho biết cỡ mẫu mỗi nhóm. Một nhóm chỉ có vài mẫu cần được diễn giải thận trọng." }
    ],
    example: { title: "Tổng hợp ba lần chạy", text: "Ví dụ dùng macro-F1 của ba seed giả lập. statistics.stdev tính độ lệch chuẩn mẫu. Giá trị này mô tả độ phân tán của ba lần chạy.", code: `from statistics import mean, stdev

runs = {7: 0.80, 13: 0.82, 42: 0.84}
scores = list(runs.values())
print("Các seed:", list(runs))
print(f"Macro-F1: {mean(scores):.3f} ± {stdev(scores):.3f}")` },
    exercise: { prompt: "Mô hình B cho các điểm 0,81, 0,83, 0,84 trên đúng ba seed ở ví dụ. Tính điểm trung bình và chênh lệch theo từng seed. Viết câu báo cáo với mức chắc chắn phù hợp.", hint: "Trừ B − A theo cùng seed trước khi lấy trung bình. Ba lần chạy cung cấp ít thông tin về những lần chạy khác.", solution: "Trung bình B ≈ 0,827. Các mức chênh B − A là +0,01, +0,01 và 0,00. Có thể viết: 'Trong ba seed và thiết lập đã thử, B có macro-F1 trung bình cao hơn A khoảng 0,007. Cần thêm lần chạy hoặc phép chia phù hợp để kiểm tra độ ổn định của mức tăng.'" },
    quiz: [
      { question: "PyTorch seed cố định có bảo đảm kết quả y hệt giữa mọi thiết bị và phiên bản không?", options: ["Có, trong mọi trường hợp", "Không, còn phụ thuộc môi trường và tính xác định của phép toán", "Có, nếu batch size đủ lớn"], answer: 1, explanation: "Seed kiểm soát nguồn ngẫu nhiên được thiết lập. Môi trường và một số phép toán có thể vẫn tạo chênh lệch." },
      { question: "Bạn cần tái lập phép chia dữ liệu. Ngoài seed, điều gì giúp kiểm tra chính xác nhất?", options: ["Màu đồ thị loss", "Tên thư mục bất kỳ", "Lưu chỉ mục hoặc định danh của mẫu trong từng tập"], answer: 2, explanation: "Các định danh mẫu cho phép phục hồi phép chia kể cả khi thứ tự tải dữ liệu thay đổi." }
    ]
  },
  {
    id: "inference-api", module: "engineering", minutes: 40,
    title: "Đưa mô hình vào một API dự đoán",
    summary: "Định nghĩa đầu vào và đầu ra, dùng lại pipeline xử lý, rồi viết kiểm thử cho yêu cầu hợp lệ và sai định dạng.",
    sections: [
      { title: "Hợp đồng đầu vào và đầu ra", text: "API cần mô tả tên trường, kiểu dữ liệu, đơn vị và thứ tự. Bài Iris dùng bốn số theo thứ tự chiều dài đài, chiều rộng đài, chiều dài cánh và chiều rộng cánh, đều tính bằng cm. Đầu ra có thể chứa loài dự đoán và phiên bản mô hình để truy vết." },
      { title: "Dùng cùng pipeline huấn luyện và suy luận", text: "Đặt phép chuẩn hóa và bộ phân loại chung một Pipeline. Trong bản triển khai thực tế, huấn luyện và kiểm định trước, lưu pipeline từ quy trình đáng tin cậy, rồi nạp một lần lúc dịch vụ khởi động. Nhờ đó, mỗi yêu cầu đi qua đúng cách tiền xử lý đã dùng khi huấn luyện." },
      { title: "Kiểm thử đường đi qua API", text: "Thử một mẫu đúng và kiểm tra API trả tên loài trong tập nhãn. Thử gửi thiếu một đặc trưng để xác nhận API trả mã 422. Đo cả độ trễ của yêu cầu, gồm kiểm tra đầu vào và suy luận, để có số liệu cho bài tiếp theo." }
    ],
    example: { title: "Thử một endpoint bằng FastAPI TestClient", text: "Cài fastapi, httpx và scikit-learn để chạy ví dụ trong Python. Bản minh họa huấn luyện mô hình nhỏ trong tệp để bạn thử hợp đồng API ngay với TestClient.", code: `from fastapi import FastAPI
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

iris = load_iris()
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
model.fit(iris.data, iris.target)
app = FastAPI()

class Sample(BaseModel):
    features: list[float] = Field(min_length=4, max_length=4)

@app.post("/predict")
def predict(sample: Sample):
    index = int(model.predict([sample.features])[0])
    return {"label": str(iris.target_names[index]), "version": "iris-demo-1"}

client = TestClient(app)
print(client.post("/predict", json={"features": [5.1, 3.5, 1.4, 0.2]}).json())
print(client.post("/predict", json={"features": [5.1, 3.5, 1.4]}).status_code)` },
    exercise: { prompt: "Viết hai assert cho ví dụ: yêu cầu hợp lệ trả mã 200 và nhãn thuộc iris.target_names. Với ba đặc trưng, kiểm tra mã phản hồi 422.", hint: "Lưu mỗi kết quả client.post vào một biến. Dùng response.status_code và response.json()[\"label\"].", solution: "Cho yêu cầu hợp lệ, kiểm tra assert response.status_code == 200 và assert response.json()['label'] in iris.target_names. Cho yêu cầu thiếu đặc trưng, kiểm tra assert invalid_response.status_code == 422." },
    quiz: [
      { question: "Nếu lúc huấn luyện dùng StandardScaler, API nên chuẩn hóa bằng cách nào?", options: ["Fit lại scaler từ từng yêu cầu", "Dùng scaler đã fit trên tập huấn luyện", "Dùng trung bình của cả train và test"], answer: 1, explanation: "Pipeline tái sử dụng các tham số huấn luyện để giữ cùng không gian đầu vào cho mô hình." },
      { question: "Ứng dụng kỳ vọng bốn đặc trưng. Bạn nên kiểm tra số lượng ở đâu?", options: ["Trong schema của đầu vào API", "Chỉ trong tệp hướng dẫn", "Sau khi model.predict chạy xong"], answer: 0, explanation: "Schema bắt dữ liệu thiếu hoặc thừa trước khi gửi đầu vào vào mô hình." }
    ]
  },
  {
    id: "monitoring", module: "engineering", minutes: 40,
    title: "Giám sát mô hình và thay đổi dữ liệu",
    summary: "Dùng độ trễ, lỗi và phân phối dữ liệu để phát hiện khi dịch vụ hoặc mô hình cần được kiểm tra.",
    sections: [
      { title: "Đo dịch vụ và chất lượng dự đoán", text: "Theo dõi tỷ lệ yêu cầu lỗi, độ trễ và lượng truy cập để đánh giá dịch vụ. P95 là phân vị 95 của độ trễ, cho biết phần lớn yêu cầu kết thúc dưới khoảng thời gian nào. Khi có nhãn thực, đo chất lượng dự đoán theo thời gian bằng chỉ số phù hợp và xem thêm các nhóm dữ liệu quan trọng." },
      { title: "Phát hiện dữ liệu thay đổi", text: "Data drift xảy ra khi phân phối đầu vào thay đổi, chẳng hạn tỷ lệ câu tiếng Anh tăng trong hệ thống xử lý tiếng Việt. So sánh thống kê hoặc biểu đồ theo các cửa sổ đủ lớn. Phân phối thay đổi là tín hiệu để điều tra. Muốn biết chất lượng đã giảm chưa, cần đánh giá dự đoán trên mẫu có nhãn hoặc có thể xác minh." },
      { title: "Lập quy trình điều tra", text: "Khi có cảnh báo, kiểm tra lượng mẫu, thời điểm bắt đầu và phiên bản dịch vụ. Tách kết quả theo nguồn hoặc thiết bị để tìm nhóm ảnh hưởng. So sánh mẫu mới với mẫu tham chiếu và ghi kết quả. Nếu lỗi bắt đầu sau một phiên bản, chuẩn bị kiểm tra phiên bản trước bằng cùng bộ mẫu." }
    ],
    example: { title: "Một tín hiệu thay đổi từ dữ liệu giả lập", text: "Hệ thống phân loại phản hồi theo dõi độ dài câu và độ trễ. So sánh trung vị câu hiện tại với dữ liệu tham chiếu, rồi tính p95 độ trễ gần đây.", code: `from statistics import median, quantiles

reference = [18, 13, 15, 17, 20, 23, 21, 12, 16, 19]
recent = [36, 41, 45, 28, 33, 37, 50, 32, 43, 29]
latency_ms = [30, 35, 32, 44, 43, 31, 59, 39, 36, 85]
p95 = quantiles(latency_ms, n=20, method="inclusive")[-1]
print(f"Trung vị số từ: {median(reference)} → {median(recent)}")
print(f"Độ trễ p95 ước lượng: {p95:.1f} ms")` },
    exercise: { prompt: "Nếu trung vị độ dài câu tăng gấp đôi nhưng chưa có nhãn thực, thiết kế ba bước điều tra trước khi quyết định huấn luyện lại.", hint: "Kiểm tra nguồn dữ liệu và cỡ mẫu. Tìm cách đo chất lượng trên một mẫu đã được xác minh.", solution: "Kiểm tra lỗi ghi log, cỡ mẫu và đối chiếu với cùng ngày hoặc khung giờ trước đó. Xem nhóm nguồn hoặc thiết bị nào làm độ dài tăng. Lấy mẫu gắn nhãn từ nhóm tăng và so metric với giai đoạn tham chiếu để biết mức ảnh hưởng trước khi quyết định." },
    quiz: [
      { question: "Độ dài câu đầu vào tăng mạnh, nhãn chưa có. Kết luận nào hợp lý?", options: ["Có tín hiệu đổi phân phối đầu vào cần kiểm tra", "Đã chứng minh macro-F1 giảm", "Cần lập tức huấn luyện lại"], answer: 0, explanation: "So sánh đầu vào phát hiện tín hiệu drift. Đánh giá chất lượng cần thêm bằng chứng về dự đoán và nhãn." },
      { question: "Chỉ số nào phản ánh độ trễ ở phần đuôi tốt hơn trung bình?", options: ["Số lượng lớp", "Seed", "P95 độ trễ"], answer: 2, explanation: "P95 giúp quan sát các yêu cầu chậm gần đuôi phân phối, nơi trung bình có thể che lấp chênh lệch." }
    ]
  }
];
